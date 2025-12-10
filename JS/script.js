import { loadEmployees } from './modules/init.js'; 

// GET DOM ELEMENTS
let empTable = document.querySelector('#employees');
let empCount = document.querySelector('#empCount');

// LOAD AND BUILD THE GRID ON PAGE LOAD
document.addEventListener("DOMContentLoaded", async () => {
    const employees = await loadEmployees();
    buildGrid(employees);
});

// DELETE EMPLOYEE
empTable.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete')) {

        if (confirm('Are you sure you want to delete this employee?')) {
            
            let rowIndex = e.target.parentNode.parentNode.rowIndex;
            empTable.deleteRow(rowIndex);
        }
    }
});

// BUILD GRID
function buildGrid(employees) {

    empTable.lastElementChild.remove();

    let tbody = document.createElement('tbody');

    for (let emp of employees) {
        tbody.innerHTML += `
            <tr>
                <td>${emp.id}</td>
                <td>${emp.name}</td>
                <td>${emp.extension}</td>
                <td><a href="mailto:${emp.email}">${emp.email}</a></td>
                <td>${emp.department}</td>
                <td><button class="btn btn-sm btn-danger delete">X</button></td>
            </tr>
        `;
    }

    empTable.appendChild(tbody);

    empCount.value = `(${employees.length})`;
}