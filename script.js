// Name: Osama Mazhud Alghamdi
// Student ID: 2336767
// CPIT405 - Lab 9: Ajax with PHP (JSON)

'use strict';

const loadButton = document.getElementById('load-data');
const statusMessage = document.getElementById('status');
const results = document.getElementById('results');
const resultsBody = document.getElementById('results-body');

loadButton.addEventListener('click', function () {
    const xhr = new XMLHttpRequest();
    loadButton.disabled = true;
    statusMessage.textContent = 'Loading...';
    results.hidden = true;
    resultsBody.replaceChildren();

    function showError(message) {
        statusMessage.textContent = message;
        console.error(message);
    }

    xhr.open('GET', 'data.php', true);
    xhr.setRequestHeader('Accept', 'application/json');
    xhr.timeout = 10000;

    xhr.onload = function () {
        if (xhr.status !== 200) {
            showError('Request failed: HTTP ' + xhr.status);
            return;
        }

        try {
            const students = JSON.parse(xhr.responseText);
            if (!Array.isArray(students) || students.some(student =>
                !student || typeof student.Name !== 'string' ||
                typeof student.Total !== 'number')) {
                throw new Error('Unexpected data format.');
            }

            // Display the JSON in the browser console (lab requirement).
            console.log('JSON response:', xhr.responseText);
            console.log('Parsed JSON:', students);
            console.table(students);

            // Also display the data on the page without refreshing it.
            for (const student of students) {
                const row = resultsBody.insertRow();
                row.insertCell().textContent = student.Name;
                row.insertCell().textContent = student.Total;
            }
            results.hidden = false;
            statusMessage.textContent = 'Data loaded successfully.';
        } catch (error) {
            showError('Unable to process the JSON response: ' + error.message);
        }
    };

    xhr.onerror = function () {
        showError('Network error. Make sure the PHP server is running.');
    };
    xhr.ontimeout = function () {
        showError('The request timed out. Please try again.');
    };
    xhr.onloadend = function () {
        loadButton.disabled = false;
    };

    xhr.send();
});
