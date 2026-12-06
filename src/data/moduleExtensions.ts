import type { Activity, Input, Module } from "../content";
import { situationBank } from "./pragmatics.ts";
import { resourceGuides } from "./learningResources.ts";
const activity = (
  title: string,
  kind: string,
  prompt: string,
  sample: string,
  criteria: string[],
  roles: { role: string; brief: string }[],
  steps: string[],
): Activity => ({
  title,
  kind,
  minutes: 20,
  grouping: "Pairs, then groups of three",
  approach: "Intercultural pragmatics, CLT and case-based learning",
  rationale:
    "Learners make a situated choice, explain its effect on the listener, change one contextual condition and negotiate a usable next turn.",
  prompt,
  sample,
  criteria,
  roles,
  steps,
});
const extensions: Record<number, Activity[]> = {
  1: [
    activity(
      "Negotiate at the repair desk",
      "Pragmatic role-play",
      "Use “Ask a repair volunteer” and “Make an honest repair promise” in Situations & choices. Perform a six-turn exchange: request, assessment, limit, clarification, agreed next step and confirmation. You need the jacket at two, but the volunteer has a queue. Do not turn an aim into a guarantee. Save the dialogue and explain two wording choices.",
      "Visitor: Could you check this tear? Volunteer: I can assess it, but I cannot promise a repair today. Visitor: I have class at two; could I return next session? Volunteer: Yes, bring it then. I asked for an assessment because the volunteer had not seen the damage; the time was a constraint, not a demand for priority.",
      [
        "Distinguishes an assessment from a promise",
        "Negotiates timing without assuming priority",
        "Explains why the roles affect the request",
      ],
      [
        {
          role: "Visitor",
          brief:
            "You need a wearable jacket at two. You can attend another session, but only if you know when.",
        },
        {
          role: "Volunteer",
          brief:
            "You have three people waiting. You can inspect the jacket but cannot promise a repair before inspection.",
        },
      ],
      [
        "Predict how an order might be interpreted.",
        "Choose a response in the explorer and justify it before opening the model.",
        "Perform the exchange; swap roles and make the helper a friend who has already agreed.",
      ],
    ),
    activity(
      "Apologise, refuse and preserve a choice",
      "Interpersonal repair simulation",
      "Use “Repair trust” and “Decline a visible patch”. First apologise for damaging a borrowed bag without choosing a repair for the owner. Then respond when the owner refuses the bright patch. Perform both roles and write 80–100 words explaining why acknowledgement, consent and the next step matter more than simply saying “sorry”.",
      "I named the torn pocket and accepted responsibility. When the owner refused the patch, I did not call them ungrateful: the bag was theirs and the design mattered to them. I offered to check another repair and asked before changing the fabric. An apology did not give me permission to decide for them.",
      [
        "Names the action without minimising it",
        "Accepts the owner’s right to decline",
        "Agrees on a concrete next step",
      ],
      [
        {
          role: "Borrower",
          brief:
            "You caused the damage and can help arrange a repair. You have not received permission to alter the bag.",
        },
        {
          role: "Owner",
          brief:
            "The original fabric matters to you. You want acknowledgement and a choice, not an unsolicited replacement.",
        },
      ],
      [
        "Write an apology that names what happened.",
        "Respond to a refusal without defending your good intentions.",
        "Change the relationship to a close friend and explain which elements can shorten and which must remain.",
      ],
    ),
    activity(
      "Choose when a proverb helps",
      "Advice and mediation clinic",
      "Compare the lost-draft situation with the preparation meeting in “Use advice without blame”. Give a four-turn response in each context, then explain “mend fences” to a teammate who does not know it. Save a Kazakh or Russian explanatory paraphrase if you can justify it; do not claim it is a traditional equivalent.",
      "After the loss I offered recovery help first; preventive advice could sound like blame. In the planning meeting I used the stitch proverb to propose backups because advice was invited. I explained “mend fences” as improving our working relationship and named an apology plus task agreement, rather than promising that trust was instantly fixed.",
      [
        "Changes advice according to timing",
        "Explains the figurative meaning for a new listener",
        "Connects metaphor to observable action",
      ],
      [
        {
          role: "Speaker",
          brief:
            "You know the proverb and want to help, but must choose the timing.",
        },
        {
          role: "Listener",
          brief:
            "In round one you have just lost work; in round two you are asking for prevention advice.",
        },
      ],
      [
        "Identify what the listener needs now.",
        "Perform both versions and ask the listener how each landed.",
        "Rewrite one response after feedback and explain the change.",
      ],
    ),
  ],
  2: [
    activity(
      "Rewrite the garden invitation for three audiences",
      "Public-message workshop",
      "Use the campaign invitation and welcome cases. Write three short messages: a voluntary public invitation, a clear instruction for volunteers who have accepted a task, and an explanation for an international visitor. State who is speaking, what action is requested and whether joining is optional. Explain why “must” belongs in neither an invented rule nor an ordinary voluntary invitation.",
      "Public: Would you like to help with our garden on Saturday? Existing volunteers: Please water these two beds before putting the tools away. New visitor: This is a voluntary student project, separate from the historical wartime campaign in our display. The accepted task permits direct coordination; it does not make membership compulsory.",
      [
        "Three identifiable audiences",
        "Clear distinction between invitation and instruction",
        "Historical voice separated from current organiser",
      ],
      [
        {
          role: "Organiser",
          brief:
            "You can invite people and coordinate accepted tasks, but cannot invent a university attendance rule.",
        },
        {
          role: "New visitor",
          brief:
            "You need to know what joining involves and whether the displayed slogan is a current command.",
        },
      ],
      [
        "Mark the requested action in each version.",
        "Ask a partner whether they would understand participation as optional.",
        "Revise any wording that creates an unsupported obligation.",
      ],
    ),
    activity(
      "Clarify contribution without guessing",
      "Meaning-negotiation role-play",
      "A notice says “Make a contribution”. In round one the organiser means time; in round two the visitor assumes money; in round three a visitor cannot do the suggested digging task. Perform clarification, explanation and an agreed option in each round. Save the dialogue and explain how the word’s possible meanings affected the interaction.",
      "Visitor: Does contribution mean money, tools or time? Organiser: We mean time, if you can spare it. Visitor: I cannot dig for long; is there another role? Organiser: In this planned event, label-writing is an option. The clarification prevented an assumed fee and made the invitation practical. Actual arrangements would need confirmation.",
      [
        "Asks before assuming a fee",
        "Makes participation conditions explicit",
        "Does not invent unconfirmed real-event arrangements",
      ],
      [
        {
          role: "Organiser",
          brief:
            "For this fictional event, contribution means an optional hour of work; labels are also needed.",
        },
        {
          role: "Visitor",
          brief:
            "You initially think contribution means a compulsory fee. You want to help in a non-digging role.",
        },
      ],
      [
        "List the possible meanings before speaking.",
        "Ask a neutral question and paraphrase the answer.",
        "Switch the brief to a clearly priced ticket and change the question accordingly.",
      ],
    ),
    activity(
      "Explain a poster without claiming to speak for its audience",
      "Museum guide simulation",
      "Use the allotment and historical-display cases. A visitor asks “Do you believe this slogan?” and then assumes an allotment is exactly the same as a familiar local garden arrangement. Write and perform an explanation that separates quotation, historical purpose, current stance and partial comparison. End with a visitor question rather than a lecture.",
      "We are analysing how a wartime message connected food growing with victory; we are not adopting every original assumption. An allotment here is a plot for growing food, often rented separately from a home. Your family garden may offer a useful comparison, but we should check which arrangements actually match. What part seems most similar to your experience?",
      [
        "Attributes the historical voice",
        "Gives a defining feature of the realia",
        "Treats comparison as partial and open to evidence",
      ],
      [
        {
          role: "Guide",
          brief:
            "Your role is to interpret an archive item, not represent every past viewer or endorse its message.",
        },
        {
          role: "Visitor",
          brief:
            "You know a local garden practice but not this institution or the campaign context.",
        },
      ],
      [
        "Explain the quotation’s speaker and audience.",
        "Test the comparison using one feature that matches and one that needs checking.",
        "Have the visitor paraphrase your explanation to check understanding.",
      ],
    ),
  ],
  3: [
    activity(
      "Repair an unfamiliar allusion",
      "Context-switch dialogue",
      "Use the Houston and Peter Pan cases. First report the projector fault to a friend who recognises the allusion, then to a technician who needs an immediate description. Next replace a Peter Pan accusation with task-based feedback. Save all three versions and explain what shared knowledge, urgency and relationship changed.",
      "With friends I could use the Houston formula, but I still named the lost connection and a next action. With the technician I omitted the joke and reported “no signal”. For the missed task I described the two absent submissions and asked for a confirmed deadline rather than labelling the teammate immature.",
      [
        "Reports the practical problem clearly",
        "Adapts the allusion to listener and urgency",
        "Replaces personal labelling with actionable feedback",
      ],
      [
        {
          role: "Reporter",
          brief:
            "Round one: relaxed rehearsal. Round two: assessed presentation with a technician. Round three: missed group tasks.",
        },
        {
          role: "Listener",
          brief:
            "In the first round you recognise the reference; in the second you need facts; in the third you need a specific request.",
        },
      ],
      [
        "Choose a response in the explorer before seeing the explanation.",
        "Keep the communicative goal fixed while changing the listener.",
        "Ask the listener to state what they understood and revise if necessary.",
      ],
    ),
    activity(
      "Introduce a visitor and explain a named day",
      "Host-and-visitor simulation",
      "Prepare a short introduction for a visiting student whose name you do not yet know how to pronounce. Ask privately about their preferred form. Then explain a World Bicycle Day invitation to someone who does not know the reference. Separate confirmed information from event details you still need to check.",
      "I asked how the visitor wanted to be introduced rather than suggesting an easier name. I used their supplied form. For World Bicycle Day I gave 3 June and explained the awareness-day context, but did not invent our campus event’s room or attendance rule. I promised only to check those details.",
      [
        "Gives the person control over address",
        "Explains the name rather than shaming missing knowledge",
        "Separates official observance from local schedule",
      ],
      [
        {
          role: "Host",
          brief:
            "You must announce a name accurately and explain an event; the local venue is not yet confirmed.",
        },
        {
          role: "Visitor",
          brief:
            "You have a preferred form and need an invitation that does not assume shared cultural memory.",
        },
      ],
      [
        "Request the preferred form privately.",
        "Give the event explanation in two or three sentences.",
        "Ask what information the visitor still needs and record what must be verified.",
      ],
    ),
    activity(
      "Correct a story and respond to a deadline",
      "Evidence-and-accountability clinic",
      "Use the Larry origin and Rome proverb cases. Give a respectful source-based correction of an overconfident origin story. Then respond to a tutor after a missed milestone without using a proverb as an excuse. Explain the difference between a known meaning, an uncertain origin, reassurance and accountability.",
      "I referred to ANU’s uncertainty statement and suggested keeping “very happy” while removing the certain origin claim. To the tutor I acknowledged the missed milestone, named completed work and offered a revised schedule. The Rome proverb can reassure a beginner, but it cannot cancel our agreement.",
      [
        "Uses an exact source for the correction",
        "Distinguishes uncertainty from unsupported certainty",
        "Acknowledges the commitment and gives a next step",
      ],
      [
        {
          role: "Speaker",
          brief:
            "You must challenge a claim and explain a missed milestone without attacking a person.",
        },
        {
          role: "Partner",
          brief:
            "First defend a memorable origin story; then act as a tutor asking what remains unfinished.",
        },
      ],
      [
        "Separate established meaning from the story about its origin.",
        "State the source and propose a precise revision.",
        "Perform the deadline conversation and check whether the plan is actionable.",
      ],
    ),
  ],
  4: [
    activity(
      "Negotiate a colour theme with a guest",
      "Invitation and refusal role-play",
      "Use the optional green-clothing case and the sensitive-event design case. Invite a guest without making colour a condition of belonging. Accept a refusal to dress in the theme. Then ask an organiser for a design brief instead of assigning a universal symbolic meaning. Explain why voluntary participation and an agreed performance costume are different contexts.",
      "The guest could attend without wearing green because the theme was optional in our event brief. I did not ask them to justify a personal preference. For the remembrance notice I asked the organiser about tone and palette rather than assuming what white means. A previously agreed costume can support a different request, but not an identity test.",
      [
        "Distinguishes theme from attendance requirement",
        "Accepts a refusal without pressure",
        "Checks the actual design brief",
      ],
      [
        {
          role: "Host/designer",
          brief:
            "The discussion’s colour theme is optional. The remembrance organiser has not supplied a palette.",
        },
        {
          role: "Guest/organiser",
          brief:
            "Decline the clothing theme; later provide a calm design brief and ask that it be followed.",
        },
      ],
      [
        "Invite and receive a refusal.",
        "Change the setting to an agreed performance costume and renegotiate.",
        "Write two reasons why the approaches differ.",
      ],
    ),
    activity(
      "Give directions without relying on colour",
      "Accessible communication task",
      "A map says only “Follow green”. Role-play a visitor who cannot use that cue and a host who must make the message usable. Redesign the instruction with text, a shape and a destination. Then change the visitor’s difficulty: they can see green but do not know what the route represents. Explain how the clarification changes.",
      "Please follow Route B, marked with a triangle, to Room 204. I asked whether those cues also appear at the stairs. When the visitor could see green but did not know its purpose, I explained the destination and label. I did not repeat “look carefully” because it answered neither problem.",
      [
        "Provides information beyond colour",
        "Checks the actual source of difficulty",
        "Uses a confirmation turn",
      ],
      [
        {
          role: "Visitor",
          brief:
            "Round one: the colour distinction is not usable. Round two: you see it but do not know its meaning.",
        },
        {
          role: "Host",
          brief:
            "You can give Route B, a triangle marker and Room 204, but must check whether the same signs appear along the route.",
        },
      ],
      [
        "Ask what information the visitor needs.",
        "Give an instruction that works without the colour name.",
        "Test it with a partner viewing a text-only version of the map.",
      ],
    ),
    activity(
      "Explain a symbol and decline an idiomatic invitation",
      "Interpretation and audience task",
      "Use the uncertain green-photo, Kazakhstan flag and celebration-idiom cases. Write a caption before and after event confirmation; answer a visitor’s flag question with attribution; and respond to a friend who invites you to “paint the town red” when you prefer dinner. Explain why a dictionary meaning, an organiser’s confirmation and a personal preference are different evidence.",
      "Before confirmation I described green lighting without naming a holiday; afterwards I could attribute it to the verified event. I linked the flag explanation to Akorda rather than every person’s feelings. With my friend I answered the intended invitation and offered dinner, not a literal discussion of paint.",
      [
        "Changes certainty when evidence changes",
        "Attributes official symbolism without stereotyping",
        "Responds to the invitation and negotiates an alternative",
      ],
      [
        {
          role: "Student guide",
          brief:
            "Your photo lacks context until round two. You also need to answer a flag question and a friend’s invitation.",
        },
        {
          role: "Visitor/friend",
          brief:
            "Ask what supports the caption, then invite a night out and allow the student to suggest another celebration.",
        },
      ],
      [
        "Separate observation from identification.",
        "State whose symbolic interpretation you report.",
        "Change the celebration message into a public notice and explain the register choice.",
      ],
    ),
  ],
  5: [
    activity(
      "Professor contact: change the relationship and available time",
      "Professor role-play circuit",
      "Use the first-contact, after-class and office-hour cases. Perform three four-turn exchanges: introduce yourself to an unfamiliar professor; move a ten-minute question out of a crowded after-class queue; and bring a specific attempted analysis to office hours. Then repeat one exchange after the professor explicitly invites a first name. Explain why identity, consent to time and preparation change the approach.",
      "At first contact I gave my name and seminar before asking whether it was a good time. In the queue I described the request honestly as a longer discussion. In office hours I showed my attempted connotation analysis and asked about its evidence. After a first-name invitation I could shorten the address, while keeping the focused question and preparation.",
      [
        "Adapts address to an expressed preference",
        "Makes the time burden visible",
        "Shows an attempt and a specific difficulty",
      ],
      [
        {
          role: "Student",
          brief:
            "You have one focused task question. In the queue it will take ten minutes; in office hours you have brought an attempted answer.",
        },
        {
          role: "Professor",
          brief:
            "You have one minute after class and a later booked slot. In the final round explicitly invite a first name.",
        },
      ],
      [
        "Choose the relevant case and predict a possible misunderstanding.",
        "Perform, swap roles and change only one contextual factor.",
        "Write a short explanation of why the new version fits.",
      ],
    ),
    activity(
      "Deadlines, absence and follow-up without assuming permission",
      "Course-process problem-solving",
      "Use the extension, absence and follow-up cases. Draft spoken requests for before a deadline and after it has passed, a catch-up question after checking available materials, and a follow-up after the stated response window. Do not invent an extension right, late penalty or universal waiting period. Explain how the factual status and the course process affect each request.",
      "Before the deadline I asked for the permitted request route and proposed a date. Afterwards I acknowledged that I had missed it without approval. For absence I named what I had checked and asked about the remaining task. My follow-up stated the original topic and real decision date without saying the professor was ignoring me.",
      [
        "Distinguishes a request from permission",
        "Acknowledges the actual deadline status",
        "Uses materials and response expectations before escalating",
      ],
      [
        {
          role: "Student",
          brief:
            "An unexpected conflict affects your work. You have not yet checked the policy; in a later round the deadline has already passed.",
        },
        {
          role: "Professor",
          brief:
            "You can point to a course process but cannot promise an outcome in this role-play. Ask the student what they have checked.",
        },
      ],
      [
        "List what is known and what must be checked.",
        "Produce separate before/after versions rather than one reusable phrase.",
        "Let the partner identify any invented rule or assumed approval.",
      ],
    ),
    activity(
      "Raise a concern, request a reference and protect privacy",
      "High-stakes conversation rehearsal",
      "Choose two cases from disagreement, grade clarification, recommendation and personal circumstances. Perform a six-turn conversation for each. Use an observable issue or request, room for clarification or refusal, and a confirmed next step. For the personal issue, request a private route without disclosing details. Save the dialogue and explain the role of evidence, authority and information sensitivity.",
      "For the mark I asked about the visible 3+4+2 total rather than demanded a higher result. For a recommendation I asked for consent, gave the actual deadline and offered materials; short notice would not create an obligation. For a personal issue I requested the appropriate private channel. I can disagree with an interpretation by giving evidence while respecting the person.",
      [
        "Uses evidence rather than personal accusation",
        "Allows clarification or refusal where relevant",
        "Chooses an appropriate audience and next step",
      ],
      [
        {
          role: "Student",
          brief:
            "Choose a genuine type of concern from the cases; use invented classroom details and no personal records.",
        },
        {
          role: "Professor",
          brief:
            "Clarify the issue, decline a request if the role card requires it, and state an appropriate next step without inventing policy.",
        },
      ],
      [
        "State the speech act: question, disagreement, request or clarification.",
        "Perform the reply, including one unexpected follow-up.",
        "Review whether the requested outcome was assumed or actually agreed.",
      ],
    ),
  ],
  6: [
    activity(
      "One question, three written genres",
      "Audience-aware rewriting",
      "Use the first-email and private-channel cases. Write a first-contact email to a lecturer, a shorter group-chat question to a classmate and a private follow-up about the same assignment. Include enough context for each reader, a precise question and the correct audience. Explain why a long formal greeting cannot compensate for missing information.",
      "My first email named the course and the exact comparison question. My classmate message could be shorter because we shared the task context. The personal follow-up went privately or through the stated course process, not to the whole class. I changed the organisation and audience, not just replaced “hi” with “dear”.",
      [
        "Keeps the question answerable in all versions",
        "Adapts context and register to the reader",
        "Uses a private route for personal information",
      ],
      [
        {
          role: "Writer",
          brief:
            "You need one assignment clarification and later a private procedural query.",
        },
        {
          role: "Reader/editor",
          brief:
            "Read as an unfamiliar lecturer, then as a classmate; identify information missing for each audience.",
        },
      ],
      [
        "Write each version without looking at the model.",
        "Have the partner state what they would need to answer.",
        "Revise the message and explain two purposeful changes.",
      ],
    ),
    activity(
      "Peer review that changes the text",
      "Constructive criticism workshop",
      "Use the peer-review, feedback-clarification and coauthor cases. Give a 70–100-word comment on “All students learn best with this website”. The writer then replies, clarifies what revision is expected and produces a narrower claim. Include a genuine evidence limit and one next action. Repeat with a factual design statement that should not be unnecessarily hedged.",
      "Reviewer: The universal claim exceeds our evidence. Could you restrict it to the activity’s intended purpose? Writer: Do you mean I should describe the design rather than claim an effect? Reviewer: Yes. Revised: The site is designed to support contextual interpretation; learner evidence would be needed to evaluate that effect. The separate checked statement “The site contains six modules” can remain definite.",
      [
        "Targets a revisable claim rather than the person",
        "Clarifies the intended action in feedback",
        "Matches certainty to the evidence",
      ],
      [
        {
          role: "Reviewer",
          brief:
            "You need a specific correction and a feasible improvement, not only praise or criticism.",
        },
        {
          role: "Writer",
          brief:
            "Ask what the reviewer means, revise the claim, and defend a definite statement when it is directly verifiable.",
        },
      ],
      [
        "Identify the unsupported scope and comparison.",
        "Exchange feedback and a clarification turn.",
        "Submit the original, comment, revised version and explanation of the change.",
      ],
    ),
    activity(
      "Distinguish a result, a proposal and an opinion",
      "Evidence-and-stance clinic",
      "Use the illustrative workshop data: nine of twelve responses were positive, with no learning test or comparison group. Write a report sentence, a cautious interpretation and a future evaluation proposal. Then negotiate the conclusion with a coauthor who wants “always effective”. Explain why “may” cannot make an unmeasured claim true.",
      "Nine of twelve respondents gave positive feedback. That observation suggests acceptance among most respondents, not measured learning gains. To evaluate learning, we would need a specified assessment design and its limits. I proposed reporting what we actually observed and separately stating what we intend to test; the coauthor’s preference did not change the evidence.",
      [
        "Reports only the given illustrative observation",
        "Separates observation, interpretation and proposal",
        "Explains why wording cannot replace evidence",
      ],
      [
        {
          role: "Writer",
          brief:
            "You can use only the clearly invented teaching dataset and must not claim an actual learner study.",
        },
        {
          role: "Coauthor",
          brief:
            "Initially ask for a stronger conclusion, then accept a wording if the writer explains the evidence limit convincingly.",
        },
      ],
      [
        "Mark each sentence as observation, interpretation or proposal.",
        "Negotiate one conclusion using a source or dataset boundary.",
        "Rewrite it for a student notice while preserving the limitation.",
      ],
    ),
  ],
};
function addExamples(
  items: Input[],
  id: number,
  lens: "input" | "decode" | "comparison",
): Input[] {
  const cases = situationBank[id];
  return items.map((block, index) => ({
    ...block,
    examples: [0, 1].map((offset) => {
      const c =
        cases[
          (index * 2 + offset + (lens === "decode" ? 1 : 0)) % cases.length
        ];
      return lens === "comparison"
        ? {
            title: c.title + " — change the setting",
            context: c.changedContext,
            wording: c.changedResponse,
            explanation:
              c.changedReason +
              " Compare this with the original case’s relationship and purpose; the difference does not establish a national trait.",
          }
        : lens === "decode"
          ? {
              title: c.title + " — decode the effect",
              context: c.context,
              wording: c.attempt,
              explanation:
                c.interpretation +
                " A possible revised response is: “" +
                c.response +
                "” " +
                c.reason,
            }
          : {
              title: c.title,
              context: c.context,
              wording: c.response,
              explanation: c.reason,
            };
    }),
  }));
}
export function expandModule(
  m: Omit<Module, "situations" | "resourceGuides">,
): Module {
  const extra = extensions[m.id];
  return {
    ...m,
    duration: m.duration + 60,
    objectives: [
      ...m.objectives,
      "Choose and justify a response in at least two specific situations, then adapt it when audience, urgency, relationship or channel changes.",
    ],
    input: addExamples(m.input, m.id, "input"),
    decode: addExamples(m.decode, m.id, "decode"),
    comparison: addExamples(m.comparison, m.id, "comparison"),
    situations: situationBank[m.id],
    resourceGuides: resourceGuides[m.id],
    activities: [...m.activities, ...extra],
    refs: [
      ...new Set([...m.refs, ...resourceGuides[m.id].map((r) => r.sourceId)]),
    ],
    assessment:
      m.assessment +
      " Then choose a situation from this module and add a short exchange: identify the intention, give a response and follow-up, change one contextual factor, and explain why your approach changes.",
    assessmentSample:
      m.assessmentSample +
      " For the practical transfer, one defensible model is: " +
      situationBank[m.id][0].response +
      " " +
      situationBank[m.id][0].reason +
      " When the setting changes: " +
      situationBank[m.id][0].changedResponse +
      " " +
      situationBank[m.id][0].changedReason,
    reflection:
      m.reflection +
      " Name a response you revised after considering the listener, and explain which contextual clue mattered.",
    teacher: [
      ...m.teacher,
      "Extension lesson, 60 min: use the three new practical tasks (20 min each). Begin with the learner’s choice before revealing a model; rotate speaker, listener and observer. The observer records the intention, contextual evidence, response, listener’s next turn and one revision.",
      "Use the situation bank selectively for rehearsal; cases are not national rules or an exhaustive list of human interactions. Review the matched resources before class. Ask learners to identify what a source establishes and which local arrangements remain unknown.",
    ],
  };
}
