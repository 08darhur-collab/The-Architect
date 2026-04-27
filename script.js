/**
 * THE 6 VECTORS (Scores normalized 0 - 100)
 * MIM: Mimicry (Adaptation/Chameleon)
 * CAL: Calculus (Transactional/Leverage tracking)
 * MAG: Magnetism (Raw presence/Gravity)
 * OPA: Opacity (Concealment of true intent)
 * FOR: Foresight (Long-game social planning)
 * DET: Detachment (Severing ties without guilt)
 */

const questions = [
    { q: "I find myself unconsciously mirroring the exact texting style, vocabulary, and emoji usage of the person I am currently talking to.", e: { mim: 2, opa: 1 } },
    { q: "If someone tells a story I have already heard, I usually let them finish it anyway and react like it is brand new information.", e: { opa: 2, mim: 1 } },
    { q: "I keep a running, silent mental tally of who pays for coffee, who owes favors, and who is currently a liability.", e: { cal: 2, det: 1 } },
    { q: "If a conversation in a group is dying, I feel a physical, agonizing responsibility to jump in and resuscitate it.", e: { mag: 2, det: -1 } },
    { q: "I intentionally hold back significant pieces of my personality until I figure out the exact 'vibe' and hierarchy of the room.", e: { opa: 2, for: 1, mim: 1 } },
    { q: "I have maintained friendships with people I find exhausting simply because they are well-connected or useful in my industry.", e: { cal: 2, for: 2, det: 1 } },
    { q: "It takes me less than five minutes in a new room to figure out exactly who holds the most social leverage.", e: { cal: 2, mag: 1 } },
    { q: "When I introduce two different friend groups, I feel a profound anxiety because I have to merge two different versions of myself.", e: { mim: 2, opa: 2 } },
    { q: "I can drop a friend, completely ghost a toxic dynamic, and sleep perfectly fine that exact same night.", e: { det: 2, cal: 1 } },
    { q: "I regularly plan out casual conversations in my head days in advance, predicting the other person's exact responses.", e: { for: 2, opa: 1 } },
    { q: "When I walk into a room, people generally stop their side conversations to look at me or include me immediately.", e: { mag: 2, mim: -1 } },
    { q: "I rarely post my unfiltered opinions online; I only post what I know will perform well or avoid tedious arguments.", e: { opa: 2, mim: 1 } },
    { q: "I have feigned complete ignorance about a topic I actually know very well, just to see how someone else would explain it to me.", e: { opa: 2, cal: 1 } },
    { q: "If I want a group to choose my restaurant or plan, I can usually steer them into picking it without them realizing I was the one doing it.", e: { for: 2, mag: 1 } },
    { q: "I heavily rely on my personal charm and charisma to get out of trouble when I miss a deadline or make a mistake.", e: { mag: 2, cal: -1 } },
    { q: "I strongly believe that 'networking' is just a polite corporate word for manipulating people into doing things for you.", e: { cal: 2, for: 1 } },
    { q: "I feel physically ill when someone is mad at me, even if I know for a fact that I was completely in the right.", e: { det: -2, mim: 1 } },
    { q: "I deliberately leave out small details of my weekend so people don't know exactly what I am up to or who I am with.", e: { opa: 2, det: 1 } },
    { q: "I am perfectly comfortable being the 'villain' in a social situation if it gets the group to a necessary, efficient conclusion.", e: { det: 2, mag: 1, mim: -2 } },
    { q: "When I am negotiating, I focus entirely on what the other person is terrified of losing, rather than what I have to gain.", e: { cal: 2, for: 2 } },
    { q: "I have caught myself adopting the hobbies or interests of the person I am dating, only to drop them when we break up.", e: { mim: 2, det: 1 } },
    { q: "I absolutely despise 'small talk' and would rather sit in total, awkward silence than pretend to care about the weather.", e: { opa: -2, mim: -2, mag: 1 } },
    { q: "If a coworker vents to me about the boss, I mentally file that information away in case I ever need it, even if I never use it.", e: { cal: 2, for: 1 } },
    { q: "I prefer to operate entirely in the background. I want the power and the safety without the spotlight or the target on my back.", e: { opa: 2, mag: -2, for: 2 } },
    { q: "If someone disrespects me, I don't blow up; I just quietly ensure they are excluded from the next five important things.", e: { for: 2, cal: 1, det: 1 } },
    { q: "I find it incredibly difficult to fake a smile. If I am miserable, my face ensures that everyone in the room knows it.", e: { opa: -2, mim: -2 } },
    { q: "People frequently confess their deepest, darkest secrets to me, even if I haven't known them for very long.", e: { mim: 1, opa: 1, mag: 1 } },
    { q: "I am deeply aware that most of my 'personality' is just a highly adapted survival mechanism I developed to navigate society.", e: { mim: 2, opa: 2, det: 1 } },
    { q: "If I am not the center of attention or the leader of the dynamic, I get bored and want to leave the room.", e: { mag: 2, mim: -1, det: 1 } },
    { q: "I view human relationships like a garden. You have to plant seeds now that won't bear fruit for years.", e: { for: 2, cal: 1 } }
];

const archetypes = [
    {
        name: "The Playmaker (Number 10)",
        quote: "You have a tactical formation for a casual brunch.",
        stats: { mim: 40, cal: 80, mag: 80, opa: 60, for: 100, det: 50 },
        desc: "Like a legendary midfielder, you overthink every interaction. You don't just exist in a social space; you orchestrate it. You know exactly where everyone is moving before they do. You smell the cold sweat of an awkward silence and instantly distribute a conversation topic to the quietest person in the room. Flawless execution."
    },
    {
        name: "The Purple Guy",
        quote: "You always come back.",
        stats: { mim: 60, cal: 90, mag: 30, opa: 100, for: 90, det: 100 },
        desc: "You operate from the shadows with terrifying, mechanical patience. You are highly detached and impossibly opaque. Socially speaking, you build elaborate traps disguised as family pizzerias. You never show your true hand, you hold grudges for decades, and no matter how many times a social circle tries to write you off, you somehow always return."
    },
    {
        name: "The Prince of All Saiyans",
        quote: "Subtlety is a tactic for the weak.",
        stats: { mim: 0, cal: 20, mag: 100, opa: 0, for: 20, det: 80 },
        desc: "You possess absolutely zero mimicry and zero opacity. You do not blend in; you just scream until your metaphorical hair turns blonde and the room agrees with you. You rely entirely on pure, blunt-force charisma and raw ego to bulldoze through social dynamics. You respect strength, despise small talk, and refuse to compromise."
    },
    {
        name: "The Underground Man",
        quote: "Spite is a valid love language.",
        stats: { mim: 10, cal: 60, mag: 10, opa: 90, for: 70, det: 90 },
        desc: "You smell like cold coffee and resentment. You overthink every minor interaction until the air in the room feels too heavy to breathe. You are hyper-conscious, deeply detached, and wildly opaque. You sit in the floorboards of the group chat, refusing to participate but judging everyone who does."
    },
    {
        name: "The Absurdist",
        quote: "One must imagine Sisyphus enjoying the group text.",
        stats: { mim: 20, cal: 10, mag: 40, opa: 70, for: 10, det: 100 },
        desc: "You are totally detached from the transactional nature of society. You sit in the corner sipping a drink, watching the social gears turn, deeply aware that none of it matters. You don't plan for the future, you don't manipulate, and you don't care if people like you. You just embrace the meaningless chaos of human interaction."
    },
    {
        name: "The Mirror Dimension",
        quote: "I am literally whoever you need me to be right now.",
        stats: { mim: 100, cal: 40, mag: 60, opa: 90, for: 20, det: 20 },
        desc: "You are the ultimate social chameleon. You unconsciously absorb the accents, hobbies, and traumas of the people around you. You are incredibly likable, but your opacity is maxed out because even *you* don't know where your real personality ends and the performance begins. Exhausting, but effective."
    },
    {
        name: "The Nepo Baby (Spiritual)",
        quote: "Things just sort of... work out for me.",
        stats: { mim: 20, cal: 0, mag: 90, opa: 10, for: 0, det: 20 },
        desc: "You don't plot. You don't calculate. You don't look ahead. You just exist, and the universe hands you the aux cord. You have incredibly high raw magnetism and absolutely zero strategy. People love you, doors open for you, and you wander through life completely oblivious to the mechanics of the grid."
    },
    {
        name: "The Cold Ledger",
        quote: "I'm not mad. I just updated row 47 in my mental spreadsheet.",
        stats: { mim: 50, cal: 100, mag: 20, opa: 80, for: 80, det: 90 },
        desc: "You view human interaction purely through the lens of compound interest. You are highly transactional, emotionally detached, and constantly tracking who is a liability. You never burn a bridge loudly; you just quietly demolish it in the middle of the night and reroute the traffic."
    },
    {
        name: "The Golden Retriever",
        quote: "I just want everyone to be in the same room and happy!",
        stats: { mim: 80, cal: 0, mag: 80, opa: 0, for: 10, det: 0 },
        desc: "You have no opacity, no detachment, and zero calculus. You just barrel into social situations with aggressive, terrifying kindness. You cannot hide your emotions, you cannot cut toxic people off, and you physically cannot handle a dying conversation. You are the glue keeping society from collapsing."
    },
    {
        name: "The Firewall",
        quote: "Access Denied.",
        stats: { mim: 10, cal: 50, mag: 20, opa: 100, for: 60, det: 90 },
        desc: "You give people absolutely nothing. You are completely opaque and incredibly detached. People can talk to you for four hours and realize later they learned zero factual information about your life. You exist behind a psychological barrier of thick glass. Very safe, very lonely."
    },
    {
        name: "The Architect",
        quote: "I planted that idea in your head three weeks ago.",
        stats: { mim: 60, cal: 80, mag: 50, opa: 90, for: 100, det: 70 },
        desc: "You are the ghost in the machine. You specialize in the long game. You use a mix of mimicry and high opacity to remain undetected while you arrange the pieces on the board. When you finally execute a social maneuver, the person thinks it was their idea all along."
    },
    {
        name: "The Main Character",
        quote: "Anyway, back to my crisis.",
        stats: { mim: 0, cal: 30, mag: 100, opa: 0, for: 30, det: 40 },
        desc: "You lack the ability to adapt to the room, primarily because you believe you ARE the room. You have zero opacity—you broadcast every single emotion you have instantly. Your raw magnetism draws people in, but your inability to read the room occasionally causes spectacular car crashes."
    }
];

window.app = (function() {
    let currentQ = 0;
    let scores = { mim: 0, cal: 0, mag: 0, opa: 0, for: 0, det: 0 };
    let maxScores = { mim: 0, cal: 0, mag: 0, opa: 0, for: 0, det: 0 };

    function init() {
        document.getElementById('start-btn').addEventListener('click', startSequence);
        document.getElementById('restart-btn').addEventListener('click', () => location.reload());

        questions.forEach(q => {
            Object.keys(q.e).forEach(k => {
                maxScores[k] += Math.abs(q.e[k]);
            });
        });
    }

    function startSequence() {
        document.getElementById('landing-page').classList.remove('active');
        document.getElementById('quiz-page').classList.add('active');
        renderQuestion();
    }

    function vote(multiplier) {
        const effects = questions[currentQ].e;
        Object.keys(effects).forEach(k => {
            scores[k] += effects[k] * multiplier;
        });

        currentQ++;
        if (currentQ < questions.length) {
            renderQuestion();
        } else {
            generateProfile();
        }
    }

    function renderQuestion() {
        document.getElementById('question-number').innerText = `QUERY ${currentQ + 1} OF ${questions.length}`;
        document.getElementById('question-text').innerText = `"${questions[currentQ].q}"`;
        let progress = (currentQ / questions.length) * 100;
        document.getElementById('progress-fill').style.width = `${progress}%`;
    }

    function generateProfile() {
        // Normalize 0 - 100
        let finalScores = {};
        Object.keys(scores).forEach(k => {
            // Shift range from [-max, max] to [0, 100]
            let normalized = maxScores[k] === 0 ? 50 : ((scores[k] + maxScores[k]) / (2 * maxScores[k])) * 100;
            finalScores[k] = Math.round(normalized);
        });

        // Euclidean Match
        let bestMatch = archetypes[0];
        let minDistance = Infinity;

        archetypes.forEach(arc => {
            let dist = Math.sqrt(
                Math.pow(finalScores.mim - arc.stats.mim, 2) +
                Math.pow(finalScores.cal - arc.stats.cal, 2) +
                Math.pow(finalScores.mag - arc.stats.mag, 2) +
                Math.pow(finalScores.opa - arc.stats.opa, 2) +
                Math.pow(finalScores.for - arc.stats.for, 2) +
                Math.pow(finalScores.det - arc.stats.det, 2)
            );
            if(dist < minDistance) { minDistance = dist; bestMatch = arc; }
        });

        // Update UI Text
        document.getElementById('res-arch').innerText = bestMatch.name;
        document.getElementById('res-quote').innerText = `"${bestMatch.quote}"`;
        document.getElementById('res-desc').innerText = bestMatch.desc;

        // Build Bars
        const labels = { mim: "MIMICRY", cal: "CALCULUS", mag: "MAGNETISM", opa: "OPACITY", for: "FORESIGHT", det: "DETACHMENT" };
        let barHtml = "";
        Object.keys(labels).forEach(k => {
            barHtml += `
            <div class="v-row">
                <div class="v-label">${labels[k]}</div>
                <div class="v-bar-bg"><div class="v-bar-fill" style="width: ${finalScores[k]}%"></div></div>
                <div class="v-score">${finalScores[k]}%</div>
            </div>`;
        });
        document.getElementById('bar-container').innerHTML = barHtml;

        document.getElementById('quiz-page').classList.remove('active');
        document.getElementById('results-page').classList.add('active');

        drawRadar(finalScores);
    }

    function drawRadar(s) {
        const canvas = document.getElementById('vector-canvas');
        const ctx = canvas.getContext('2d');
        const cx = canvas.width / 2;
        const cy = canvas.height / 2;
        const radius = 110;

        const keys = ['mim', 'cal', 'mag', 'opa', 'for', 'det'];
        const labels = ['MIMICRY', 'CALCULUS', 'MAGNETISM', 'OPACITY', 'FORESIGHT', 'DETACHMENT'];

        ctx.clearRect(0,0, canvas.width, canvas.height);

        // Draw Web
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 1;
        for(let level=1; level<=4; level++) {
            let r = radius * (level/4);
            ctx.beginPath();
            for(let i=0; i<6; i++) {
                let angle = (Math.PI * 2 * i) / 6 - Math.PI / 2;
                ctx.lineTo(cx + r * Math.cos(angle), cy + r * Math.sin(angle));
            }
            ctx.closePath();
            ctx.stroke();
        }

        // Draw Axes & Labels
        ctx.fillStyle = '#64748b';
        ctx.font = "10px 'Space Mono'";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        for(let i=0; i<6; i++) {
            let angle = (Math.PI * 2 * i) / 6 - Math.PI / 2;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + radius * Math.cos(angle), cy + radius * Math.sin(angle));
            ctx.stroke();

            let lx = cx + (radius + 25) * Math.cos(angle);
            let ly = cy + (radius + 25) * Math.sin(angle);
            ctx.fillText(labels[i], lx, ly);
        }

        // Draw User Data Shape
        ctx.beginPath();
        for(let i=0; i<6; i++) {
            let angle = (Math.PI * 2 * i) / 6 - Math.PI / 2;
            let val = Math.max(0.05, s[keys[i]] / 100); 
            let x = cx + (radius * val) * Math.cos(angle);
            let y = cy + (radius * val) * Math.sin(angle);
            if(i===0) ctx.moveTo(x,y);
            else ctx.lineTo(x,y);
        }
        ctx.closePath();
        
        ctx.strokeStyle = '#00e5ff';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = 'rgba(0, 229, 255, 0.2)';
        ctx.fill();
        
        // Draw Points
        for(let i=0; i<6; i++) {
            let angle = (Math.PI * 2 * i) / 6 - Math.PI / 2;
            let val = Math.max(0.05, s[keys[i]] / 100); 
            let x = cx + (radius * val) * Math.cos(angle);
            let y = cy + (radius * val) * Math.sin(angle);
            ctx.beginPath();
            ctx.arc(x, y, 4, 0, Math.PI*2);
            ctx.fillStyle = '#11131a';
            ctx.fill();
            ctx.lineWidth = 2;
            ctx.strokeStyle = '#00e5ff';
            ctx.stroke();
        }
    }

    return { init, vote };
})();

document.addEventListener("DOMContentLoaded", app.init);