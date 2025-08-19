 document.addEventListener("DOMContentLoaded", function () {
        const form = document.getElementById("userData");
        const tabledata = document.getElementById("tabledata");

        const entries = JSON.parse(localStorage.getItem("userEntries")) || [];
        entries.forEach(addRowToTable);

        form.addEventListener("submit", function (e) {
          e.preventDefault();

          const name = document.getElementById("name").value.trim();
          const email = document.getElementById("email").value.trim();
          const password = document.getElementById("password").value.trim();
          const dob = document.getElementById("dob").value;
          const terms = document.getElementById("terms").checked ? "Yes" : "No";

          const entry = { name, email, password, dob, terms };

          entries.push(entry);
          localStorage.setItem("userEntries", JSON.stringify(entries));
          addRowToTable(entry);

          form.reset();
        });

        function addRowToTable(entry) {
          const row = document.createElement("tr");

          const cell1 = document.createElement("td");
          cell1.textContent = entry.name;
          row.appendChild(cell1);

          const cell2 = document.createElement("td");
          cell2.textContent = entry.email;
          row.appendChild(cell2);

          const cell3 = document.createElement("td");
          cell3.textContent = entry.password;
          row.appendChild(cell3);

          const cell4 = document.createElement("td");
          cell4.textContent = entry.dob;
          row.appendChild(cell4);

          const cell5 = document.createElement("td");
          cell5.textContent = entry.terms;
          row.appendChild(cell5);

          tabledata.appendChild(row);
        }
      });
