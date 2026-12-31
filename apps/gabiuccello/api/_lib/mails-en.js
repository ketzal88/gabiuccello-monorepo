// Mails a quien compró en inglés (/en/kit/). Mismos tipos que mails.js.
// La instalación es autónoma: ningún mail ofrece ayuda humana para instalar. La reseña sí pide respuesta.
const firma = "Gabi\nBuild with AI Kit";
const trabado = "Stuck? Paste the error into your AI and tell it which step you're on, and it will work through it with you. There's also a \"When something doesn't work\" section at the end of REQUESTS.md.";

export function plantillasEn(rec, { link, crear, agenda, baja, oferta, sesionUrl, usdSesion, packs, faltan }) {
  const listar = xs => (xs.length > 2 ? `${xs.slice(0, -1).join(", ")} and ${xs.at(-1)}` : xs.join(" and "));
  const packsListos = packs.filter(p => p.repo).map(p =>
    `Your ${p.nombre} is ready too: ${p.repo}${p.invitacion ? `\nAccept that invitation here: ${p.invitacion}` : ""}\n${p.instalar}`);
  const px = packs[0] || {}, varios = faltan.length > 1, black = faltan[0]?.black; // pack suelto: siempre es uno solo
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
        packs.length ? `You added ${listar(packs.map(p => p.el))}. We use the same GitHub username to create ${packs.length > 1 ? "a copy of each one. To install them, open the README in each copy." : `your copy. ${px.instalar}`}` : "",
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
    packs: {
      subject: varios ? "The packs your kit doesn't have yet" : "The one pack your kit doesn't have yet",
      text: [
        "Hi,",
        `The kit has what you need to build. Each pack teaches your AI about one subject, and ${varios ? "these are the ones you don't have yet" : "there's only one you don't have yet"}:`,
        ...faltan.map(p => `${p.nombre}, USD ${p.usd}\n${p.detalle}`),
        `You can buy ${varios ? "them" : "it"} from your purchase page: ${link}\nPay by card, enter your GitHub username and you get your copy.`,
        varios ? "I'd only add the one you're going to use this month." : "",
        firma,
        darseDeBaja,
      ],
    },
    black: {
      subject: black ? `One month in: 33% off until ${black.fechaEn}` : "",
      text: black ? [
        "Hi,",
        `You've had the kit for a month, so here's a discount: until the end of ${black.fechaEn} (Argentina time) you get 33% off ${varios ? "the packs you haven't added yet" : "the only pack you're missing"}.`,
        ...faltan.map(p => `${p.nombre}: USD ${p.usdBlack} instead of USD ${p.usd}\n${p.detalle}\nAdd it: ${p.black.url}`),
        `${varios ? "Each link opens" : "The link opens"} the payment page with the discount already applied. Pay by card, enter your GitHub username and you get your copy.`,
        varios ? "I'd only add the one you're going to use this month." : "",
        firma,
        darseDeBaja,
      ] : [],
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
            ...packsListos,
            firma,
          ]
        : [
            "Hi,",
            `We created your delivery copy of the kit and invited you to it: ${repo}`,
            `1. Accept the invitation here: ${repo}/invitations (sign in with the GitHub account you entered). It expires in 7 days. If you miss it, enter your username again at ${link} and we'll send a new one.`,
            `2. ${crearProyecto}`,
            "3. In your project, open INSTALL.md and continue from step 3.",
            ...packsListos,
            firma,
          ],
    },
    bienvenida_pack: {
      subject: `Your ${px.nombre}`,
      text: [
        "Hi,",
        `Your payment went through. You bought ${px.el}. ${px.detalle}`,
        px.repo
          ? `We already created your private copy of the pack: ${px.repo}`
          : `1. Enter your GitHub username here: ${link}\nWe use it to create your private copy of the pack right away.\n2. GitHub will email you an invitation. Accept it from that email.`,
        px.instalar,
        firma,
      ],
    },
    recordatorio_pack: {
      subject: "We still need your GitHub username for the pack",
      text: [
        "Hi,",
        `You haven't entered your GitHub username yet, so we couldn't give you ${px.el}.`,
        `It takes a minute, here: ${link}`,
        firma,
      ],
    },
    version: {
      subject: `Kit ${rec.novedad?.version}: what changed and how to update`,
      text: [
        "Hi,",
        `Version ${rec.novedad?.version} of the kit is out and your copy already has it. Here's what's new:`,
        (rec.novedad?.lineas || []).map(l => `- ${l}`).join("\n"),
        "To add it to your project, open the project with your AI and paste this request:",
        `"Update my kit. The new version is at ${repo}. Clone that whole repository, with its history, into a temporary folder outside my project. Then, from the root of my project, run the file .claude/core/hooks/scripts/kit-update.py that is inside that folder: that only shows what is going to change. Explain it to me in plain words and wait for my yes. Only then run it again with --apply and follow what it says."`,
        "What you changed stays, and your code isn't touched. If your AI already told you about it and you said yes, there's nothing to do.",
        "If you work in the cloud and it says it can't open that repository, add it to the session or do this from your computer.",
        firma,
        darseDeBaja,
      ],
    },
    acceso_pack: {
      subject: `Your ${px.nombre} is ready`,
      text: [
        "Hi,",
        `We created your private copy of ${px.el}: ${px.repo}`,
        px.invitacion ? `1. Accept the invitation here: ${px.invitacion} (sign in with the GitHub account you entered). It expires in 7 days. If you miss it, enter your username again at ${link} and we'll send a new one.` : "Your GitHub account already has access.",
        px.instalar,
        firma,
      ],
    },
  };
}
