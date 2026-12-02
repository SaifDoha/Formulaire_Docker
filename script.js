let etudiants = JSON.parse(localStorage.getItem("etudiants")) || [];
console.log(etudiants);

const champs = ["nom", "prenom", "email", "filiere"];
const id = document.getElementById("id");

function afficher() {
  localStorage.setItem("etudiants", JSON.stringify(etudiants));
  document.getElementById("liste").innerHTML = etudiants.map((e, i) => `
    <tr>
      <td>${e.nom}</td><td>${e.prenom}</td><td>${e.email}</td><td>${e.filiere}</td>
      <td>
        <button onclick="modifier(${i})">Modifier</button>
        <button class="supprimer" onclick="supprimer(${i})">Supprimer</button>
      </td>
    </tr>`).join("");
}

document.getElementById("form").onsubmit = event => {
  event.preventDefault(); // Empêche le rechargement de la page
  const e = {};
  champs.forEach(c => e[c] = document.getElementById(c).value);
  console.log(e);

  if (id.value === "") etudiants.push(e);
  else 
    etudiants[id.value] = e;

  event.target.reset(); // Réinitialise le formulaire
  id.value = "";
  afficher();
};

function modifier(i) {
  id.value = i;
  champs.forEach(c => document.getElementById(c).value = etudiants[i][c]);
}

function supprimer(i) {
  if (confirm("Supprimer ?")) {
    etudiants.splice(i, 1);
    afficher();
  }
}

afficher();
