(function () {
  const HUB = { x: 500, y: 350 };
  const linesLayer = document.getElementById("lines-layer");
  const stationsLayer = document.getElementById("stations-layer");
  const legend = document.getElementById("legend");
  const overlay = document.getElementById("trainOverlay");
  const caption = document.getElementById("windowCaption");

  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalClose = document.getElementById("modalClose");
  const modalLine = document.getElementById("modalLine");
  const modalTitle = document.getElementById("modalTitle");
  const modalSub = document.getElementById("modalSub");
  const modalBody = document.getElementById("modalBody");

  const svgNS = "http://www.w3.org/2000/svg";

  function buildList(title, items) {
    const h = document.createElement("h4");
    h.textContent = title;
    const ul = document.createElement("ul");
    items.forEach((i) => {
      const li = document.createElement("li");
      li.textContent = i;
      ul.appendChild(li);
    });
    const frag = document.createDocumentFragment();
    frag.appendChild(h);
    frag.appendChild(ul);
    return frag;
  }

  function openItinerary(line, station) {
    modalLine.textContent = line.name;
    modalTitle.textContent = station.name;
    modalSub.innerHTML = station.blurb;
    modalBody.innerHTML = "";
    modalBody.appendChild(buildList("Things to Do", station.things));
    modalBody.appendChild(buildList("Places to See", station.sights));
    modalBody.appendChild(buildList("Restaurants & Bars", station.food));
    modalBackdrop.classList.add("open");
  }

  function closeModal() {
    modalBackdrop.classList.remove("open");
  }
  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  function playTrainTransition(line, station) {
    caption.textContent = `Now arriving in ${station.name}…`;
    overlay.classList.add("active");
    const duration = 1150;
    setTimeout(() => {
      overlay.classList.remove("active");
      openItinerary(line, station);
    }, duration);
  }

  // Render lines + stations
  LINES.forEach((line) => {
    const points = [{ x: HUB.x, y: HUB.y }, ...line.stations.map((s) => ({ x: s.x, y: s.y }))];
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1];
      const cur = points[i];
      const mx = (prev.x + cur.x) / 2;
      const my = (prev.y + cur.y) / 2;
      d += ` Q ${prev.x} ${cur.y}, ${cur.x} ${cur.y}`;
    }
    const path = document.createElementNS(svgNS, "path");
    path.setAttribute("d", d);
    path.setAttribute("class", "rail-line");
    path.setAttribute("stroke", line.color);
    linesLayer.appendChild(path);

    line.stations.forEach((station, idx) => {
      const g = document.createElementNS(svgNS, "g");
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      g.setAttribute("aria-label", `${station.name}, ${line.name} — view daytrip itinerary`);

      const dot = document.createElementNS(svgNS, "circle");
      dot.setAttribute("cx", station.x);
      dot.setAttribute("cy", station.y);
      dot.setAttribute("r", 6);
      dot.setAttribute("fill", line.color);
      dot.setAttribute("stroke", "#0b1226");
      dot.setAttribute("stroke-width", "1.5");
      dot.setAttribute("class", "station-dot");
      g.appendChild(dot);

      const label = document.createElementNS(svgNS, "text");
      const labelOffsetX = station.x >= HUB.x ? 10 : -10;
      label.setAttribute("x", station.x + labelOffsetX);
      label.setAttribute("y", station.y + 4);
      label.setAttribute("text-anchor", station.x >= HUB.x ? "start" : "end");
      label.setAttribute("class", "station-label");
      label.textContent = station.name;
      g.appendChild(label);

      const activate = () => playTrainTransition(line, station);
      g.addEventListener("click", activate);
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activate();
        }
      });

      stationsLayer.appendChild(g);
    });

    const legendItem = document.createElement("div");
    legendItem.className = "legend-item";
    legendItem.innerHTML = `<span class="legend-swatch" style="background:${line.color}"></span>${line.name}`;
    legend.appendChild(legendItem);
  });

  // Golden ticket -> MTA / Metro-North
  document.getElementById("goldenTicket").addEventListener("click", () => {
    window.open("https://www.mta.info/schedules", "_blank", "noopener");
  });
})();
