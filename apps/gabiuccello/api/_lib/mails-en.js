// Mails a quien compró el kit en inglés (/en/kit/). Mismos tipos que mails.js, sin los de packs, que están en español.
// La instalación es autónoma: ningún mail ofrece ayuda humana para instalar. La reseña sí pide respuesta.
const firma = "Gabi\nBuild with AI Kit";
const trabado = "Stuck? Paste the error into your AI and tell it which step you're on, and it will work through it with you. There's also a \"When something doesn't work\" section at the end of REQUESTS.md.";

export function plantillasEn(rec, { link, crear, agenda, baja, oferta, sesionUrl, usdSesion }) {
  const repo = rec.copia_repo ? `https://github.com/${rec.copia_repo}` : "";
  const crearProyecto = `Create your project in your own GitHub account: ${crear}\nPick a name, leave "Private" selected and click "Create repository". That's where you'll always work, and whatever you build stays in your account.`;
  const darseDeBaja = baja ? `If you'd rather not get emails like this one, unsubscribe here: ${baja}` : "";
  return {
    bienvenida: {
      subject: "Your access to the Build with AI Kit",
      text: [
        "Hi,",
        "Your payment went through. You install the kit yourself with the guide, so there's nobody to wait for:",
        repo
          ? `1. You already entered your GitHub username (${rec.github_usuario}) and we created your delivery copy: ${repo}`
          : `1. Enter your GitHub username here: ${link}\nIf you don't have an account, create one for free at https://github.com/signup and come back to this link. We use your username to give you access right away.`,
        repo
          ? `2. Accept the invitation: ${repo}/invitations (while signed in to GitHub).`
          : "2. GitHub will email you an invitation. Accept it from that email.",
        repo
          ? `3. ${crearProyecto}`
          : "3. Create your project in your own GitHub account with the \"Create my project\" button on that same page. Whatever you build stays in your account.",
        "4. In your project, open INSTALL.md and continue from step 3. When you finish, try request 1 in REQUESTS.md.",
        agenda ? `You added the 1-hour 1:1 session. Pick your time here: ${agenda}\nYou don't need to wait for it to install the kit. Bring your idea and we'll turn it into a plan.` : "",
        trabado,
        firma,
      ],
    },
    recordatorio_github: {
      subject: "We still need your GitHub username",
      text: [
        "Hi,",
        "You haven't entered your GitHub username yet, so we couldn't give you access to the kit.",
        `It takes a minute, here: ${link}`,
        "No account? Create one for free at https://github.com/signup and come back to the link. You get access as soon as you enter it.",
        firma,
      ],
    },
    dia2: {
      subject: "Your first request",
      text: [
        "Hi,",
        "If you haven't started yet, just do this today:",
        "1. Open your project, the one you created in your GitHub account: in the Claude app, from Code; in ChatGPT, from Codex.\n2. Copy request 1 from REQUESTS.md (a one-page landing page), change what's in brackets and send it.\n3. Ask it \"tell me how to see it\" and look at the page before asking for changes.",
        `If you don't have access yet, enter your GitHub username here: ${link}`,
        agenda ? `Have you picked a time for your 1-hour session? If not, book it here: ${agenda}` : "",
        trabado,
        firma,
      ],
    },
    // ---- seguimiento (cron) ----
    recordatorio_github_2: {
      subject: "You still don't have access to the kit",
      text: [
        "Hi,",
        "You bought the kit a few days ago and you still don't have access, because we're missing your GitHub username.",
        `Enter it here and you'll get access on the spot: ${link}`,
        "GitHub is where the things your AI builds are stored. The account is free and you can create it at https://github.com/signup",
        firma,
        darseDeBaja,
      ],
    },
    dia7: {
      subject: "One week with the kit",
      text: [
        "Hi,",
        "It's been a week. If something isn't coming out the way you want, asking for less at a time usually fixes it: get the basic version working, look at it, and only then ask for the details.",
        "At the end of REQUESTS.md there's a section called \"When something doesn't work\", with what to do if your AI gets stuck.",
        agenda
          ? `If you haven't used your 1-hour session yet, pick a time here: ${agenda}`
          : oferta
            ? `If you'd like to plan your project with me, you can add a 1-hour 1:1 session. We go over your idea, put it in order and get it started.\n\nOn its own it costs USD 150. Because you bought the kit, it's USD ${usdSesion} until ${oferta.fechaEn}, with this link: ${oferta.url}`
            : "",
        firma,
        darseDeBaja,
      ],
    },
    resena: {
      subject: "What did you build with the kit?",
      text: [
        "Hi,",
        "You've had the kit for about three weeks and I'd like to know how it went, including if it didn't go well. Reply to this email and tell me:",
        "1. What you built, or what you tried to build.\n2. What helped you most and where you got stuck.\n3. Whether you'd recommend it to someone, and to whom.",
        "If I can publish your answer on the website, add \"you can publish it\" and the name you want me to use. If you don't say so, I'll read it and keep it to myself.",
        firma,
        darseDeBaja,
      ],
    },
    otra_sesion: {
      subject: "Shall we keep working on your project?",
      text: [
        "Hi,",
        agenda ? `It's been a month since your purchase. If you haven't used your 1-hour session yet, book it here: ${agenda}` : "",
        sesionUrl ? `If we've already had it and you want to go over what you built with me, you can add another hour (USD 150): ${sesionUrl}\nYou pay and pick a time on the same page.` : "",
        firma,
        darseDeBaja,
      ],
    },
    siguiente: {
      subject: "An idea for your next project",
      text: [
        "Hi,",
        "If the first thing you built is already running, I'd try something you do by hand every week.",
        "In REQUESTS.md, request 4 automates a spreadsheet and request 6 handles a task that repeats. Request 6 shows you a plan first, so you can see what it would do before it writes any code.",
        "Ask for it in a new folder inside your project, so it doesn't get mixed with what you already have.",
        firma,
        darseDeBaja,
      ],
    },
    acceso: {
      subject: "Your kit is ready",
      text: rec.invitacion_estado === "ya_tenia_acceso"
        ? [
            "Hi,",
            `Your GitHub account already has access to the kit: ${repo}`,
            `1. ${crearProyecto}\nIf you already created it, skip this step.`,
            "2. In your project, open INSTALL.md and continue from step 3.",
            firma,
          ]
        : [
            "Hi,",
            `We created your delivery copy of the kit and invited you to it: ${repo}`,
            `1. Accept the invitation here: ${repo}/invitations (sign in with the GitHub account you entered). It expires in 7 days. If you miss it, enter your username again at ${link} and we'll send a new one.`,
            `2. ${crearProyecto}`,
            "3. In your project, open INSTALL.md and continue from step 3.",
            firma,
          ],
    },
  };
}
