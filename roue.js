   let listePrenoms = JSON.parse(localStorage.getItem('maListeNoms')) || [];
   let currentLang = 'fr';

    const translations = {
        fr: {
            title: "La Roue",
            spin: "Lancer la roue",
            ready: "Prêt ?",
            config: "Configuration",
            histTitle: "Historique",
            listTitle: "Participants",
            clear: "Effacer l'historique",
            destiny: "Le destin choisit...",
            winner: "L'élu est ...",
            empty: "<b>ALERTE !!!</b> LISTE VIDE",
            confirmClear: "Effacer l'historique ?",
            addTitle: "Ajouter des noms",
            addBtn: "Ajouter",
            resetBtn: "Vider la liste",
            count: "noms enregistrés"
        },
        br: {
            title: "Ar Rod",
            spin: "Reiñ lusk d'ar rod",
            ready: "Prest oc'h ?",
            config: "Kefluniadur",
            histTitle: "Istoradur",
            listTitle: "Perzhidi",
            clear: "Dilemel an istoradur",
            destiny: "An tonkad a zibab...",
            winner: "An hini dibabet eo...",
            empty: "<b>DIWALL !!!</b> ROLL GLOID",
            confirmClear: "Dilemel an istoradur ?",
            addTitle: "Ouzhpennañ anvioù",
            addBtn: "Ouzhpennañ",
            resetBtn: "Goullonderiñ ar roll",
            count: "anv enrolllet",
        },
        en: {
            title: "The Wheel",
            spin: "Spin the wheel",
            ready: "Ready ?",
            config: "Settings",
            histTitle: "History",
            listTitle: "Participants",
            clear: "Clear history",
            destiny: "Destiny chooses...",
            winner: "The chosen one is...",
            empty: "<b>ALERT!!!</b> EMPTY LIST",
            confirmClear: "Clear history?",
            addTitle: "Add Names",
            addBtn: "Add",
            resetBtn: "Clear list",
            count: "names saved"
        },
        jp: {
            title: "ルーレット",
            spin: "回す",
            ready: "準備はいい？",
            config: "設定",
            histTitle: "履歴",
            listTitle: "参加者",
            clear: "履歴を削除",
            destiny: "運命が決める...",
            winner: "当選者は...",
            empty: "<b>警告！！！</b> リストが空です",
            confirmClear: "履歴を削除しますか？",
            addTitle: "名前を追加",
            addBtn: "追加",
            resetBtn: "リストをクリア",
            count: "名の登録済み"
        },
        ru: {
            title: "Колесо",
            spin: "Крутить колесо",
            ready: "Готовы?",
            config: "Настройки",
            histTitle: "История",
            listTitle: "Участники",
            clear: "Очистить историю",
            destiny: "Судьба выбирает...",
            winner: "Избранный: ...",
            empty: "<b>ВНИМАНИЕ !!!</b> СПИСОК ПУСТ",
            confirmClear: "Очистить историю?",
            addTitle: "Добавить имена",
            addBtn: "Добавить",
            resetBtn: "Очистить список",
            count: "имен записано"
        },
        hy: {
            title: "Անիվը",
            spin: "Պտտել անիվը",
            ready: "Պրա՞ստ եք",
            config: "Կարգավորումներ",
            histTitle: "Պատմություն",
            listTitle: "Մասնակիցներ",
            clear: "Ջնջել պատմությունը",
            destiny: "Ճակատագիրն է ընտրում...",
            winner: "Ընտրյալն է...",
            empty: "<b>ԶԳՈՒՇԱՑՈՒՄ !!!</b> ՑՈՒՑԱԿԸ ԴԱՏԱՐԿ Է",
            confirmClear: "Ջնջե՞լ պատմությունը",
            addTitle: "Ավելացնել անուններ",
            addBtn: "Ավելացնել",
            resetBtn: "Դատարկել ցուցակը",
            count: "գրանցված անուն"
        },
        el: {
            title: "Ο Τροχός",
            spin: "Γύρισε τον τροχό",
            ready: "Έτοιμοι;",
            config: "Ρυθμίσεις",
            histTitle: "Ιστορικό",
            listTitle: "Συμμετέχοντες",
            clear: "Διαγραφή ιστορικού",
            destiny: "Το πεπρωμένο επιλέγει...",
            winner: "Ο εκλεκτός είναι...",
            empty: "<b>ΠΡΟΣΟΧΗ !!!</b> ΑΔΕΙΑ ΛΙΣΤΑ",
            confirmClear: "Διαγραφή ιστορικού;",
            addTitle: "Προσθήκη ονομάτων",
            addBtn: "Προσθήκη",
            resetBtn: "Άδειασμα λίστας",
            count: "ονόματα καταχωρήθηκαν"
        },
        de: {
            title: "Das Glücksrad",
            spin: "Rad drehen",
            ready: "Bereit?",
            config: "Konfiguration",
            histTitle: "Verlauf",
            listTitle: "Teilnehmer",
            clear: "Verlauf löschen",
            destiny: "Das Schicksal entscheidet...",
            winner: "Der Auserwählte ist...",
            empty: "<b>ALARM !!!</b> LISTE LEER",
            confirmClear: "Verlauf löschen?",
            addTitle: "Namen hinzufügen",
            addBtn: "Hinzufügen",
            resetBtn: "Liste leeren",
            count: "Namen registriert"
        },
        sp: {
            title: "La rueda",
            spin: "Gira la rueda",
            ready: "Listo ?",
            config: "Configuración",
            histTitle: "Histórico",
            listTitle: "Participantes",
            clear: "Borrar historial",
            destiny: "El destino elige...",
            winner: "El elegido es...",
            empty: "LISTA VACÍA",
            confirmClear: "¿Borrar?",
            addTitle: "Agregar nombres",
            addBtn: "Agregar",
            resetBtn: "Limpiar",
            count: "nombres"
        }
    };
    const affichage = document.getElementById('res');
    const inputNom = document.getElementById('inputNom');
    const listeHistoVisuelle = document.getElementById('listeHistorique');
    const listeNomsVisuelle = document.getElementById('listeNomsPresents');
    const compteurDiv = document.getElementById('compteur');
    function updateInterface() {
        const t = translations[currentLang] || translations['fr'];
        document.getElementById('txt-title').innerText = t.title;
        document.getElementById('btn-spin').innerText = t.spin;
        document.getElementById('txt-config').innerText = t.config;
        document.getElementById('txt-hist-title').innerText = t.histTitle;
        document.getElementById('txt-list-title').innerText = t.listTitle;
        document.getElementById('btn-clear').innerText = t.clear;
        document.getElementById('txt-add-title').innerText = t.addTitle;
        document.getElementById('btn-add').innerText = t.addBtn;
        document.getElementById('btn-reset-list').innerText = t.resetBtn;
        if (affichage.innerText.includes("?") || affichage.innerText.includes("Ready") || affichage.innerText.includes("Prêt")) {
            affichage.innerText = t.ready;
        }
        updateCompteur();
        renderListeNoms();
    }
    function updateCompteur() {
        const t = translations[currentLang] || translations['fr'];
        compteurDiv.innerText = `${listePrenoms.length} ${t.count}`;
    }
    function renderListeNoms() {
        listeNomsVisuelle.innerHTML = "";
        listePrenoms.forEach(nom => {
            let li = document.createElement('li');
            li.innerText = nom;
            listeNomsVisuelle.appendChild(li);
        });
    }
    function ajouterNomManuel() {
        const nom = inputNom.value.trim();
        if (nom !== "" && !listePrenoms.includes(nom)) {
            listePrenoms.push(nom);
            localStorage.setItem('maListeNoms', JSON.stringify(listePrenoms));
            inputNom.value = "";
            updateCompteur();
            renderListeNoms();
            affichage.style.color = "white";
            const t = translations[currentLang] || translations['fr'];
            if(affichage.innerHTML.includes("VIDE") || affichage.innerHTML.includes("EMPTY")) affichage.innerText = t.ready;
        }
    }
    function resetListeNoms() {
        if (confirm("Voulez-vous supprimer TOUS les noms ?")) {
            listePrenoms = [];
            localStorage.setItem('maListeNoms', JSON.stringify(listePrenoms));
            updateCompteur();
            renderListeNoms();
        }
    }
    inputNom.addEventListener("keypress", (e) => { if (e.key === "Enter") ajouterNomManuel(); });
    function tirageUnique() {
        const t = translations[currentLang] || translations['fr'];
        let historique = JSON.parse(localStorage.getItem('historiqueRoue')) || [];
        let disponibles = listePrenoms.filter(p => !historique.includes(p));

        if (disponibles.length === 0) {
            affichage.style.color = "#ff4444";
            affichage.innerHTML = t.empty;
            return;
        }
        affichage.style.color = "white";
        affichage.style.opacity = "0.5";
        affichage.innerText = t.destiny;

        setTimeout(() => {
            const indexAleatoire = Math.floor(Math.random() * disponibles.length);
            const gagnant = disponibles[indexAleatoire];
            affichage.style.opacity = "1";
            affichage.innerHTML = `${t.winner} <br><span class="name-tag">${gagnant}</span>`;
            ajouterAListeVisuelle(gagnant, true);
        }, 600);
    }
    function ajouterAListeVisuelle(nom, doitSauvegarder = true) {
        let li = document.createElement('li');
        li.innerHTML = `• ${nom}`;
        listeHistoVisuelle.prepend(li);
        if (doitSauvegarder) {
            let actuel = JSON.parse(localStorage.getItem('historiqueRoue')) || [];
            if (!actuel.includes(nom)) {
                actuel.push(nom);
                localStorage.setItem('historiqueRoue', JSON.stringify(actuel));
            }
        }
    }
    function viderHistorique() {
        const t = translations[currentLang] || translations['fr'];
        if (confirm(t.confirmClear)) {
            localStorage.removeItem('historiqueRoue');
            listeHistoVisuelle.innerHTML = "";
            affichage.innerText = t.ready;
            affichage.style.color = "white";
        }
    }
    document.getElementById('langue').addEventListener('change', (e) => {
        currentLang = e.target.value;
        updateInterface();
    });
    window.onload = () => {
        const sauvegardeHisto = JSON.parse(localStorage.getItem('historiqueRoue')) || [];
        sauvegardeHisto.forEach(nom => ajouterAListeVisuelle(nom, false));
        updateInterface();
    };