document.addEventListener("DOMContentLoaded", () => {
  // ------------------------------------------------------------------
  // 1. Lógica de Navegação
  // ------------------------------------------------------------------
  const btnVerAgenda = document.getElementById("btn-ver-agenda");
  const btnVerReservas = document.getElementById("btn-ver-reservas");
  const btnVoltar = document.getElementById("btn-voltar");
  const btnVoltarReservas = document.getElementById("btn-voltar-reservas");

  // Navegação Principal (Menu -> Agenda / Menu -> Reservas)
  if (btnVerAgenda) {
    btnVerAgenda.addEventListener("click", () => {
      window.location.href = "agenda.html";
    });
  }

  if (btnVerReservas) {
    btnVerReservas.addEventListener("click", () => {
      window.location.href = "reservas.html";
    });
  }

  // Navegação Voltar (Agenda/Reservas -> Menu)
  if (btnVoltar) {
    btnVoltar.addEventListener("click", () => {
      window.location.href = "index.html";
    });
  }

  if (btnVoltarReservas) {
    btnVoltarReservas.addEventListener("click", () => {
      window.location.href = "index.html";
    });
  }

  // ------------------------------------------------------------------
  // 2. Lógica do Calendário (Agenda.html)
  // ------------------------------------------------------------------
  const calendarGrid = document.getElementById("calendar-grid"); // Referência CORRETA ao GRID
  const currentMonthYearEl = document.getElementById("current-month-year");
  const prevMonthBtn = document.getElementById("prev-month");
  const nextMonthBtn = document.getElementById("next-month");

  if (calendarGrid) {
    // Define o mês inicial
    let currentDate = new Date(2025, 4, 1); // Maio de 2025

    const monthNames = [
      "Janeiro",
      "Fevereiro",
      "Março",
      "Abril",
      "Maio",
      "Junho",
      "Julho",
      "Agosto",
      "Setembro",
      "Outubro",
      "Novembro",
      "Dezembro",
    ];

    function renderCalendar() {
      // Limpa APENAS os números dos dias (mantendo os 7 cabeçalhos)
      while (calendarGrid.children.length > 7) {
        calendarGrid.removeChild(calendarGrid.lastChild);
      }

      const month = currentDate.getMonth();
      const year = currentDate.getFullYear();
      currentMonthYearEl.textContent = `${monthNames[month]} ${year}`;

      const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0=Dom
      const lastDayOfMonth = new Date(year, month + 1, 0).getDate();
      const prevMonthLastDay = new Date(year, month, 0).getDate();

      // Preenche os dias do mês anterior (inativos)
      for (let i = 0; i < firstDayOfMonth; i++) {
        const dayEl = document.createElement("span");
        dayEl.classList.add("calendar-day", "day-inactive");
        dayEl.textContent = prevMonthLastDay - firstDayOfMonth + i + 1;
        calendarGrid.appendChild(dayEl);
      }

      // Preenche os dias do Mês Atual
      for (let day = 1; day <= lastDayOfMonth; day++) {
        const dayEl = document.createElement("span");
        dayEl.classList.add("calendar-day");
        dayEl.textContent = day;

        // Lógica de seleção
        dayEl.addEventListener("click", () => {
          // 1. Remove a classe 'day-selected' de qualquer outro dia
          document
            .querySelectorAll(".calendar-day.day-selected")
            .forEach((d) => {
              d.classList.remove("day-selected");
            });
          // 2. Adiciona a classe 'day-selected' ao dia clicado
          dayEl.classList.add("day-selected");
          alert(`Dia ${day} de ${monthNames[month]} de ${year} selecionado!`);
        });

        calendarGrid.appendChild(dayEl);
      }

      // Preenche os primeiros dias do próximo mês (inativos)
      const totalDaysRendered = firstDayOfMonth + lastDayOfMonth;
      const remainingSlots = 42 - totalDaysRendered; // Tenta completar 6 semanas (42 slots)

      for (let i = 1; i <= remainingSlots; i++) {
        const dayEl = document.createElement("span");
        dayEl.classList.add("calendar-day", "day-inactive");
        dayEl.textContent = i;
        calendarGrid.appendChild(dayEl);
      }
    }

    // Eventos de navegação (Próximo/Anterior)
    prevMonthBtn.addEventListener("click", () => {
      currentDate.setMonth(currentDate.getMonth() - 1);
      renderCalendar();
    });

    nextMonthBtn.addEventListener("click", () => {
      currentDate.setMonth(currentDate.getMonth() + 1);
      renderCalendar();
    });

    // Renderiza o calendário na inicialização
    renderCalendar();
  }
});
