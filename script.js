let etudiants = JSON.parse(localStorage.getItem("etudiants")) || [];

const champs = ["nom", "prenom", "email", "filiere"];
const id = document.getElementById("id");

// Le texte saisi est affiché tel quel, jamais interprété comme du HTML.
const echapper = texte => texte.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

function afficher() {
  localStorage.setItem("etudiants", JSON.stringify(etudiants));
  document.getElementById("liste").innerHTML = etudiants.map((e, i) => `
    <tr>
      ${champs.map(c => `<td>${echapper(e[c])}</td>`).join("")}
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
