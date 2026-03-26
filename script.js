const ticketForm = document.getElementById('ticketForm');
const ticketsUl = document.getElementById('tickets');
const errorMsg = document.getElementById('error');

function createTicket(title, description, priority) {
    const li = document.createElement('li');
    li.className = 'ticket';

    const infoDiv = document.createElement('div');
    infoDiv.className = 'ticket-info';
    infoDiv.innerHTML = `
        <div class="ticket-field"><strong>Subject:</strong> ${title}</div>
        <div class="ticket-field"><strong>Description:</strong> ${description}</div>
        <div class="ticket-field"><strong>Priority:</strong> ${priority}</div>
    `;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "btn delete";
    deleteBtn.addEventListener('click', function() { li.remove(); });

    li.appendChild(infoDiv);
    li.appendChild(deleteBtn);

    return li;
}

ticketForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const title = document.getElementById('title').value.trim();
    const description = document.getElementById('description').value.trim();
    const priority = document.getElementById('priority').value;

    if (title === '') {
        errorMsg.textContent = "Ticket subject is required.";
        return;
    }
    errorMsg.textContent = '';

    const newTicket = createTicket(title, description, priority);
    ticketsUl.appendChild(newTicket);

    ticketForm.reset();
});