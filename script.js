{
  const $ = (id) => document.getElementById(id);
  // Floors of the pagoda, from the top down
  const floors = ["The top floor stands for empty space, the part of everything you can't touch.", "Things that grow, move and change.", "Energy and will. Also why wooden pagodas needed a good caretaker.", "Things that flow and take the shape of what holds them.", "The ground floor. Solid things, and where you're standing."];
  const pick = (i) => { $("fl").textContent = floors[i]; [...$("pag").children].forEach((b, n) => b.setAttribute("aria-pressed", n === i)); };
  $("pag").onclick = (e) => { const b = e.target.closest("button"); if (b) pick(+b.dataset.i); };
  pick(4);
  // Wish lantern
  let kind = 1;
  const lantern = () => { const d = document.createElement("div"); d.className = "ln wait"; d.innerHTML = `<img src="img/lantern-${kind}.svg" alt=""><b></b>`; $("up").append(d); return d; };
  let now = lantern();
  $("wt").oninput = () => { now.querySelector("b").textContent = $("wt").value; };
  $("wf").onsubmit = (e) => {
    e.preventDefault();
    if (!$("wt").value.trim()) { $("ws").textContent = "Write something first, then let it go."; $("wt").focus(); return; }
    const old = now; old.className = "ln fly2"; setTimeout(() => old.remove(), 7000);
    $("ws").textContent = "There it goes. Watch until you can't see it."; $("wt").value = ""; kind = 3 - kind;
    setTimeout(() => (now = lantern()), 2200);
  };
}
