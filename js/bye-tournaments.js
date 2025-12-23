// Data som kan endres lett - i praksis ville du hentet dette fra en backend
const byeTournaments = [
    {
        id: 1,
        name: "Last Chance Bye - Standard",
        date: "8. august 2025",
        time: "16:30",
        location: "Pilestredet 52",
        format: "Standard",
        participants: 32,
        fee: "250 kr",
        rounds: "4",
        prize: "Billett + Bye (4-0) + extra prizes",
        registration: "https://docs.google.com/forms/d/e/1FAIpQLSdYRIl-WnBKM990ypvdVhlVmVzWPtNWMBq5bRkVTY82C_J4Kg/viewform"
    },
    // Flere turneringer kan legges til her
];

document.addEventListener('DOMContentLoaded', () => {
    loadByeTournaments();
});

function loadByeTournaments() {
    const container = document.getElementById('byeTournamentsList');
    
    if (byeTournaments.length === 0) {
        container.innerHTML = ``
            <div class="no-tournaments">
                <p>Ingen bye-turneringer registrert ennå. Følg Discord for oppdateringer!</p>
            </div>
        `;`
        return;
    }

    container.innerHTML = byeTournaments.map(tournament => ``
        <div class="tournament-card">
            <div class="tournament-header">
                <h3>${tournament.name}</h3>
                <span class="tournament-date">${tournament.date} - ${tournament.time}</span>
            </div>
            <div class="tournament-details">
                <div class="detail-row">
                    <span class="label">Format:</span>
                    <span class="value">${tournament.format}</span>
                </div>
                <div class="detail-row">
                    <span class="label">Max deltakere:</span>
                    <span class="value">${tournament.participants}</span>
                </div>
                <div class="detail-row">
                    <span class="label">Entré:</span>
                    <span class="value">${tournament.fee}</span>
                </div>
                <div class="detail-row">
                    <span class="label">Runder:</span>
                    <span class="value">${tournament.rounds}</span>
                </div>
                <div class="detail-row">
                    <span class="label">Premier:</span>
                    <span class="value">${tournament.prize}</span>
                </div>
            </div>
            <a href="${tournament.registration}" target="_blank" class="btn btn-secondary">
                Meld deg på
            </a>
        </div>
    `).join('');`
}