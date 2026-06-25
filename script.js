const statements = [
  "I experience relationships rather than things as a source of relief when I am stressed.",
  "I seek help, comfort, or support from a person rather than a thing. In contrast, addictions are ways you get relief or distraction from unwanted feelings without needing people.",
  "I can ask for help when I am unsure of myself.",
  "I can list eight feelings I experience on a regular basis.",
  "I can identify and articulate these feelings with my spouse and kids.",
  "I use my feelings to identify my needs, and I am able to communicate my needs and ask directly for what I need, rather than hoping someone will guess correctly.",
  "I know my childhood history, so I am aware when the past is influencing my present feelings and causing me to overreact.",
  "I can name five strengths I possess in my character and talents, and three weaknesses.",
  "I can recover quickly from a mistake.",
  "I can find middle ground in life, versus being an eternal optimist or constant pessimist.",
  "I can delay gratification and wait for something I want.",
  "I am aware of my spouse's behavior when he or she is stressed and can take measures to bring him or her relief.",
  "I can admit when I am wrong and apologize without saying, \"I am sorry, but...\"",
  "I can accept criticism and feedback and thoughtfully consider it.",
  "I am a good listener and know how to ask thoughtful questions.",
  "I have experienced the connection and closeness that results when a conflict is resolved.",
  "I can say no and draw boundaries even when it makes someone mad.",
  "I know how to use my anger to identify more vulnerable feelings underneath the anger and communicate the more vulnerable feelings.",
  "I can control the level of my reactivity so I am able to stay engaged in difficult conversations.",
  "I am comfortable with reality and don't minimize problems.",
  "I can keep listening and explore another's feelings, experiences, and point of view even when I disagree with him or her.",
  "I can ask to be held or hugged when I need comfort.",
  "I am not afraid of conflict, because I have skills to compromise, negotiate, and usually resolve conflict.",
  "I don't hold on to resentments and am able to forgive my spouse.",
  "Because I have relationships with God and close friends, I don't expect my spouse to meet every need.",
  "I have compassion for my spouse in his or her areas of weakness because I understand the childhood wounds that contributed to those areas of struggle.",
  "I don't have secrets I am keeping from my spouse.",
  "I can ask for a do-over and try again when I blow it with my spouse."
];

const date = new Date();
const dayOfMonth = date.getDate();
const statementIndex = getStatementIndex(date);

const todayDate = document.querySelector("#today-date");
const todayNumber = document.querySelector("#today-number");
const todayStatement = document.querySelector("#today-statement");
const statementList = document.querySelector("#statement-list");
const menuButtons = document.querySelectorAll(".menu-button");
const views = {
  today: document.querySelector("#today-view"),
  all: document.querySelector("#all-view")
};

todayDate.textContent = new Intl.DateTimeFormat(undefined, {
  weekday: "long",
  month: "long",
  day: "numeric"
}).format(date);
todayNumber.textContent = `Statement ${statementIndex + 1}`;
todayStatement.textContent = statements[statementIndex];

statementList.innerHTML = statements
  .map(
    (statement, index) => `
      <li>
        <span class="list-number">${index + 1}</span>
        <p class="list-text">${escapeHtml(statement)}</p>
      </li>
    `
  )
  .join("");

menuButtons.forEach((button) => {
  button.addEventListener("click", () => setView(button.dataset.view));
});

function getStatementIndex(currentDate) {
  const day = currentDate.getDate();

  if (day <= statements.length) {
    return day - 1;
  }

  return seededStatementIndex(currentDate);
}

function seededStatementIndex(currentDate) {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth() + 1;
  const day = currentDate.getDate();
  const seed = year * 10000 + month * 100 + day;

  return Math.abs(Math.sin(seed) * 10000) % statements.length | 0;
}

function setView(viewName) {
  Object.entries(views).forEach(([name, view]) => {
    view.classList.toggle("is-visible", name === viewName);
  });

  menuButtons.forEach((button) => {
    const isActive = button.dataset.view === viewName;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-current", isActive ? "page" : "false");
  });
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
