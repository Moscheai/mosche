
document.getElementById("gen").onclick = async () => {
  const prompt = document.getElementById("prompt").value.trim();
  if(!prompt) return alert("Bitte Prompt eingeben!");

  const result = document.getElementById("result");
  result.innerHTML = "Generiere...";

  const r = await fetch(window.MY_API_URL, {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({prompt})
  });

  if(!r.ok){ result.innerHTML = "Fehler"; return; }

  const data = await r.json();
  const img = "data:image/png;base64," + data.image;
  result.innerHTML = `<img src="${img}">`;
};
