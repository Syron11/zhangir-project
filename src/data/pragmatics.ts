export type Situation = {
  id: string;
  title: string;
  category: string;
  context: string;
  intention: string;
  attempt: string;
  interpretation: string;
  response: string;
  reason: string;
  followUp: string;
  changedContext: string;
  changedResponse: string;
  changedReason: string;
};
export type WorkedExample = {
  title: string;
  context: string;
  wording: string;
  explanation: string;
};
export const situationBank: Record<number, Situation[]> = {
  1: [
    {
      id: "repair-service",
      title: "Ask a repair volunteer without treating help as an order",
      category: "Requests",
      context:
        "At a campus repair event, a student meets a volunteer for the first time. Several other people are waiting; the volunteer has not examined the jacket.",
      intention: "Find out whether help is possible and how to join the queue.",
      attempt: "Fix this before my class.",
      interpretation:
        "The imperative and deadline can imply that the volunteer has already accepted the job and must prioritise this student.",
      response:
        "Could you check whether this tear can be repaired? I have class at two; if there is a queue, I can leave it for another session.",
      reason:
        "The question requests an assessment rather than assuming a service entitlement. Naming the time explains a constraint; offering another session recognises the volunteer’s workload.",
      followUp:
        "Volunteer: I can look now, but the repair would take longer. Student: Thanks. Which session should I bring it to?",
      changedContext:
        "A friend has already agreed to sew the same tear and asks what to do next.",
      changedResponse:
        "Please stitch the loose seam first; I’ll hold the fabric.",
      changedReason:
        "An agreed shared task permits a more direct instruction. Directness is not automatically rude when roles and consent are clear.",
    },
    {
      id: "repair-apology",
      title: "Repair trust after damaging borrowed property",
      category: "Apologies",
      context:
        "You borrowed a classmate’s bag and tore a pocket. You have not yet told them. The bag has personal value.",
      intention:
        "Acknowledge responsibility and agree on repair without deciding for the owner.",
      attempt:
        "It is only a pocket. I’ll patch it and everything will be fine.",
      interpretation:
        "“Only” minimises the loss, and announcing a patch removes the owner’s choice.",
      response:
        "I tore the pocket while using your bag, and I’m sorry. Would you prefer a repair, or should we look at another option together?",
      reason:
        "A specific apology names the action and its effect. Offering a choice recognises that restoring an object does not automatically restore trust.",
      followUp:
        "Owner: Please do not change the original fabric. Borrower: Understood. I’ll ask about a less visible repair before doing anything.",
      changedContext:
        "The owner has already approved a particular repair and asks for a progress update.",
      changedResponse:
        "The repair shop can restore the seam on Friday. Is that timing still suitable?",
      changedReason:
        "Now the issue is an agreed action and timing, so repeating a long apology is less useful than a clear update.",
    },
    {
      id: "repair-refusal",
      title: "Decline a visible patch without insulting the helper",
      category: "Refusals",
      context:
        "A volunteer offers a bright patch for a jacket you want to wear at a formal presentation.",
      intention: "Decline this design while appreciating the offer.",
      attempt: "That patch looks terrible.",
      interpretation:
        "A criticism of the design may be heard as a criticism of the volunteer’s taste or effort.",
      response:
        "Thank you for offering. I need the jacket for a formal presentation, so I’d prefer a less visible repair. Is there another option?",
      reason:
        "The reason connects the refusal to use and audience rather than the helper’s competence. The final question keeps negotiation open.",
      followUp:
        "Volunteer: We only have bright patches today. Student: I understand; I’ll keep the jacket and check another option.",
      changedContext:
        "A close friend asks for honest feedback on two experimental patch designs.",
      changedResponse:
        "For this jacket I prefer the smaller patch; the bright one draws attention away from the rest of the design.",
      changedReason:
        "Feedback has been invited. A specific design reason is more useful than either a blunt insult or empty praise.",
    },
    {
      id: "repair-group",
      title: "Explain “mend fences” to a tutor through actions",
      category: "Repairing misunderstanding",
      context:
        "After a group argument, a tutor asks how the team will work together before its next deadline.",
      intention: "Show that a relationship metaphor leads to a concrete plan.",
      attempt: "We will mend fences. Everything is repaired.",
      interpretation:
        "The idiom may sound reassuring but gives no evidence that work or trust has changed.",
      response:
        "We need to mend fences after the argument. I will apologise for interrupting, and we will agree on speaking turns and written responsibilities today.",
      reason:
        "The metaphor identifies social repair; the actions make the commitment observable. A tutor assessing teamwork needs more than a positive phrase.",
      followUp:
        "Tutor: How will you check the agreement? Student: We’ll review the task list together tomorrow and record any changes.",
      changedContext:
        "A teammate does not recognise the idiom in an English-medium meeting.",
      changedResponse:
        "By “mend fences”, I mean improve our working relationship after the disagreement.",
      changedReason:
        "An explanation preserves the communicative purpose without assuming shared idiom knowledge. Compare a contextual Kazakh or Russian paraphrase, not national attitudes.",
    },
    {
      id: "repair-proverb",
      title: "Use advice without sounding as though you blame someone",
      category: "Advice",
      context:
        "A teammate has just lost a draft after a software problem and is upset. You know the proverb “a stitch in time saves nine”.",
      intention: "Help with recovery before discussing prevention.",
      attempt: "A stitch in time saves nine. You should have made a backup.",
      interpretation:
        "Correct advice can function as blame when it arrives immediately after a loss.",
      response:
        "That is frustrating. Shall we check the recovery folder together? After that, we could set up a shared backup.",
      reason:
        "Timing changes the effect of the proverb. Immediate practical support addresses the current need; preventive advice can wait until the person can act on it.",
      followUp:
        "Teammate: Yes, help me look first. Student: Let’s check the saved versions before changing anything.",
      changedContext:
        "At a planned preparation meeting, the group asks how to avoid losing its next draft.",
      changedResponse:
        "A stitch in time saves nine: let’s agree on backups before we start.",
      changedReason:
        "Advice is now invited and future-focused, so the same image can encourage prevention rather than criticise a recent mistake.",
    },
    {
      id: "repair-promise",
      title: "Make an honest repair promise across languages",
      category: "Expectations",
      context:
        "You help at a student repair desk. A visitor asks whether “we aim to repair everything we can” means their bag is guaranteed to be fixed.",
      intention: "Explain a qualified institutional promise in plain English.",
      attempt: "Yes, it means we fix everything.",
      interpretation:
        "The reply turns an aim into an unconditional promise and creates an expectation the notice does not support.",
      response:
        "It means we try to repair items where possible. We need to inspect your bag before we can say whether we can repair it.",
      reason:
        "“Try” and the inspection condition preserve the limit. In a Kazakh or Russian explanation, keep that condition instead of translating the message as a guarantee.",
      followUp:
        "Visitor: So should I leave it now? Student: Let me check the intake instructions with the organiser first.",
      changedContext:
        "A technician has inspected the bag and explicitly confirmed an agreed repair and collection time.",
      changedResponse:
        "The agreed seam repair is booked for Friday. If anything changes, we will contact you.",
      changedReason:
        "A confirmed arrangement permits a more definite update; its scope is still the agreed seam repair, not every possible defect.",
    },
  ],
  2: [
    {
      id: "meaning-invitation",
      title: "Turn a campaign command into a voluntary invitation",
      category: "Invitations",
      context:
        "Your group wants students to join a voluntary campus garden. A historical display nearby contains “Dig for victory”.",
      intention:
        "Invite participation without pretending the wartime slogan is a current instruction.",
      attempt: "Dig for victory! All students must join us on Saturday.",
      interpretation:
        "An imperative plus “must” turns a voluntary invitation into an apparent obligation and borrows authority from a different historical setting.",
      response:
        "Would you like to join our campus garden on Saturday? You can help for an hour; taking part is optional.",
      reason:
        "The invitation states who may participate and what commitment is requested. Explaining the historical slogan separately keeps its original wartime purpose visible.",
      followUp:
        "Visitor: Is this a required university event? Organiser: No. It is a student-led invitation.",
      changedContext:
        "The approved garden coordinator gives an agreed task to volunteers who have already joined.",
      changedResponse:
        "Please water these two beds before we put the tools away.",
      changedReason:
        "Within an accepted shared task, a direct instruction can be efficient and appropriate. It still does not make membership compulsory.",
    },
    {
      id: "meaning-contribution",
      title: "Clarify a culturally loaded “contribution”",
      category: "Clarification",
      context:
        "A campus notice says “Please make a contribution to our garden”. A visitor does not know whether money, food or work is expected.",
      intention: "Clarify the expected action without embarrassment.",
      attempt: "How much do I have to pay?",
      interpretation:
        "The question assumes a compulsory payment even though the notice has not specified money or obligation.",
      response:
        "When you say “contribution”, do you mean money, donated tools or time helping in the garden?",
      reason:
        "The word has several possible contextual meanings. Naming plausible alternatives lets the organiser specify the intended practice instead of leaving the visitor to guess.",
      followUp:
        "Organiser: We mean an hour of volunteering, if you can spare it. Visitor: Thanks; is there also a way to help from home?",
      changedContext:
        "A clearly priced ticket says the entry fee is 1,000 tenge.",
      changedResponse: "Is the 1,000-tenge ticket available at the entrance?",
      changedReason:
        "The text already specifies a payment. The useful clarification concerns purchase arrangements, not the general meaning of “contribution”.",
    },
    {
      id: "meaning-allotment",
      title: "Explain realia to a new visitor",
      category: "Mediation",
      context:
        "An international visitor understands “garden” but asks what “allotment” means in the museum text.",
      intention:
        "Explain the institution without claiming an exact local equivalent.",
      attempt: "It is just a dacha. They are exactly the same.",
      interpretation:
        "An approximate translation is presented as complete equivalence, hiding differences in land use and arrangements.",
      response:
        "Here, an allotment means a plot used for growing food, often rented separately from a home. Is there a local garden arrangement you would compare it with?",
      reason:
        "The explanation gives a defining feature before inviting comparison. A visitor can identify a partial parallel without being told that two cultural institutions are identical.",
      followUp:
        "Visitor: My family grows vegetables outside the city. Guide: That is a useful comparison; the renting arrangement in this text still needs explaining.",
      changedContext:
        "Two classmates have already defined “allotment” in their shared project.",
      changedResponse:
        "Let’s use the allotment example in our second paragraph.",
      changedReason:
        "Shared background allows a shorter reference. Repeating the full definition is unnecessary unless a new reader joins.",
    },
    {
      id: "meaning-display",
      title: "Quote persuasion without endorsing it",
      category: "Public explanation",
      context:
        "A museum visitor sees a wartime poster in your student display and asks whether your group supports every idea expressed in it.",
      intention:
        "Distinguish analysing a historical message from promoting it today.",
      attempt: "The poster says it, so that is what we believe.",
      interpretation:
        "The reply collapses the original campaign voice and the present curator’s voice.",
      response:
        "We are examining how this wartime campaign used “victory” to encourage food growing. Displaying the poster does not mean we adopt every assumption of its original message.",
      reason:
        "Attribution identifies the historical speaker and analytical purpose. A curator should not let quotation marks carry all the work of explaining stance.",
      followUp:
        "Visitor: Whose view is in the label? Student: The first sentence describes the archive; the final question is our discussion prompt.",
      changedContext:
        "You are writing a new student campaign about a goal your group has chosen.",
      changedResponse:
        "Our group invites students to grow food together and share what we harvest.",
      changedReason:
        "Here the group is the speaker, so it should own the message rather than present it as a historical quotation.",
    },
    {
      id: "meaning-welcome",
      title: "Make “everyone welcome” specific",
      category: "Participation",
      context:
        "A visitor reads “Everyone welcome” on your campus garden notice but has no tools and cannot dig for long.",
      intention:
        "Clarify whether the invitation actually includes different ways of participating.",
      attempt: "Everyone means everyone. Just come and dig.",
      interpretation:
        "A broad welcome is contradicted by assuming the same equipment and physical task for every participant.",
      response:
        "You do not need to bring tools for the demonstration. You can also help with labels or planning; which activity would suit you?",
      reason:
        "The organiser specifies practical conditions and offers options rather than demanding a personal explanation. These arrangements are hypothetical for this task, not a promise about a real event.",
      followUp:
        "Visitor: I could help write labels. Organiser: Great; let’s agree on a time and the materials you need.",
      changedContext:
        "You do not know the real event’s equipment or access arrangements.",
      changedResponse:
        "I’ll check the organiser’s access and equipment information rather than promise an arrangement I cannot confirm.",
      changedReason:
        "Welcoming language should not become invented operational information. Verify a concrete arrangement before asserting it.",
    },
    {
      id: "meaning-refusal",
      title: "Decline a voluntary task while keeping the relationship",
      category: "Refusals",
      context:
        "A classmate asks you to volunteer in the garden during the hour you have a lab. They interpret your hesitation as lack of interest.",
      intention: "Decline this time without implying rejection of the project.",
      attempt: "I am busy. Maybe.",
      interpretation:
        "“Maybe” leaves the organiser unsure whether to count on your attendance.",
      response:
        "I cannot join the Saturday morning session because I have a lab. I am interested in the project; could I help with the labels on Monday instead?",
      reason:
        "A clear refusal of one time is kinder to planning than an ambiguous hint. A genuine alternative separates availability from enthusiasm; do not offer one you cannot fulfil.",
      followUp:
        "Classmate: Monday works. Student: Please send the label brief so I can confirm what I can finish.",
      changedContext: "You do not want to join and cannot offer any help.",
      changedResponse: "Thank you for inviting me, but I cannot take this on.",
      changedReason:
        "A respectful refusal does not require a false alternative or a detailed personal justification.",
    },
  ],
  3: [
    {
      id: "names-houston",
      title: "Choose between an allusion and an urgent report",
      category: "Urgency",
      context:
        "During a relaxed group rehearsal, the projector stops working. Two teammates know the Apollo 13 reference.",
      intention:
        "Signal a manageable problem while maintaining a friendly mood.",
      attempt: "Houston, we have a problem. [No explanation follows.]",
      interpretation:
        "The allusion may amuse familiar listeners but gives a technician no information about the actual fault.",
      response:
        "Houston, we have a problem: the projector has lost its connection. Could someone check the cable while I open the backup slides?",
      reason:
        "The allusion is optional; the specific fault and next actions make the report useful. Shared knowledge explains the humorous tone, not the technical problem.",
      followUp:
        "New teammate: Why Houston? Student: It refers to the Apollo 13 exchange with Mission Control; I’m using a familiar later formula, not quoting the original words.",
      changedContext:
        "A technician needs a rapid, unambiguous fault report during an assessed presentation.",
      changedResponse:
        "The projector has no signal. Can we switch to the backup screen?",
      changedReason:
        "Time pressure and an unfamiliar listener favour explicit information over a cultural allusion. This classroom case is not a spaceflight procedure.",
    },
    {
      id: "names-peter",
      title: "Avoid turning a literary comparison into a personal attack",
      category: "Feedback",
      context:
        "A teammate enjoys games but has missed two planning tasks. You need to address the missed work.",
      intention:
        "Request a specific change without labelling their personality.",
      attempt: "You are such a Peter Pan. Grow up.",
      interpretation:
        "The precedent name activates not growing up and can become a criticism of the person rather than the missed work.",
      response:
        "The last two planning tasks were not submitted. Can you confirm whether you can finish the timetable by Thursday, or should we reassign it?",
      reason:
        "Observable behaviour and a workable request address the problem. A literary label may be unfamiliar, humiliating or too broad to help the person act.",
      followUp:
        "Teammate: I can finish it Thursday. Student: Thanks; let’s record that deadline together.",
      changedContext:
        "The teammate introduces their own playful nickname and asks you to use it in a friendly game.",
      changedResponse:
        "Our Peter Pan is organising the games today—shall we start with the quiz?",
      changedReason:
        "Consent, familiarity and a playful shared purpose can support an affectionate use. That does not license the same label in a complaint or assessment.",
    },
    {
      id: "names-pronunciation",
      title: "Ask how to pronounce a name",
      category: "Respectful address",
      context:
        "You will introduce a visiting student at an English-medium event. You are unsure how to pronounce their name.",
      intention:
        "Introduce them accurately without making their name a spectacle.",
      attempt: "Your name is too difficult. Can I call you something easier?",
      interpretation:
        "The request centres the introducer’s convenience and suggests that the person’s identity needs changing.",
      response:
        "I want to introduce you correctly. Could you say your name for me, and tell me which form you would like me to use?",
      reason:
        "A private check gives the person authority over pronunciation and address. Write a pronunciation note for yourself if they agree; do not infer a nickname from nationality.",
      followUp:
        "Visitor: Please use this short form. Host: Thank you. I’ll use that in the introduction.",
      changedContext:
        "The person has already supplied a preferred form in the event brief.",
      changedResponse:
        "Use the supplied preferred form and check privately only if its pronunciation is unclear.",
      changedReason:
        "Repeatedly asking for a “real” name can undermine a preference already given. Respect the information relevant to the present interaction.",
    },
    {
      id: "names-larry",
      title: "Challenge an attractive origin story respectfully",
      category: "Evidence",
      context:
        "A classmate writes that “happy as Larry” certainly refers to a particular boxer, but the ANU source marks the origin as unknown.",
      intention:
        "Correct the certainty of a claim without ridiculing the writer.",
      attempt: "You made that up. Delete it.",
      interpretation:
        "The accusation assigns dishonest intention when the classmate may simply have repeated an appealing story.",
      response:
        "The ANU entry says the origin is unknown. Could we keep the established meaning, “very happy”, and label the proposed origin as unconfirmed?",
      reason:
        "Pointing to the exact source separates a verifiable meaning from an uncertain explanation. The proposed revision offers a practical solution rather than only criticism.",
      followUp:
        "Classmate: But I saw the story online. Student: We can compare sources, but we should not change “possible” into “certain” without evidence.",
      changedContext:
        "A source has directly confirmed the origin of a different expression.",
      changedResponse:
        "According to this source, the expression developed from the event it documents.",
      changedReason:
        "A supported origin can be reported with attribution. Uncertainty should match the evidence, not become a habit of doubting every claim equally.",
    },
    {
      id: "names-rome",
      title: "Use a place-name proverb without excusing a missed commitment",
      category: "Advice",
      context:
        "Your group has missed an agreed milestone. Someone says “Rome wasn’t built in a day” to a tutor waiting for an explanation.",
      intention:
        "Acknowledge that quality takes time while taking responsibility for the plan.",
      attempt: "Rome wasn’t built in a day, so the deadline does not matter.",
      interpretation:
        "A proverb intended to encourage patience is used as though it cancels an agreement.",
      response:
        "Rome wasn’t built in a day, but we did miss our agreed milestone. We have finished the source table and can send a revised schedule today.",
      reason:
        "The reassurance is separated from accountability. The tutor needs an honest status and next step, not an idiom as a substitute for evidence.",
      followUp:
        "Tutor: What remains? Student: Two labels and their references; here is who is completing each one.",
      changedContext:
        "A friend is discouraged after their first attempt at a difficult skill, with no missed agreement.",
      changedResponse:
        "Rome wasn’t built in a day. Which small step would you like to practise next?",
      changedReason:
        "In a supportive, non-accountability setting, the proverb can reassure without appearing to evade a responsibility.",
    },
    {
      id: "names-holiday",
      title: "Explain a named day rather than assume shared memory",
      category: "Mediation",
      context:
        "An international classmate sees “Join us on World Bicycle Day” but does not know the date or purpose.",
      intention:
        "Make the invitation usable for someone without the reference.",
      attempt: "Everyone knows what day that is.",
      interpretation:
        "The response treats missing background knowledge as a personal failure and still does not give usable event information.",
      response:
        "World Bicycle Day is on 3 June. Our student group is planning a cycling discussion that afternoon; I’ll send the time and venue when they are confirmed.",
      reason:
        "The official named day supplies cultural background; local event details require separate confirmation. Knowing a heortonym is not the same as knowing an event schedule.",
      followUp:
        "Classmate: Is the university event mandatory? Student: This example is a voluntary student plan, not a university requirement.",
      changedContext:
        "The invitation is to a St Patrick’s Day discussion with classmates who may not celebrate it.",
      changedResponse:
        "We are discussing St Patrick’s Day as a cultural topic. You are welcome to join the discussion; celebrating it is not required.",
      changedReason:
        "A religiously rooted real heortonym in the course model and a UN awareness-day quasi-heortonym invite different background explanations. Neither name creates an obligation to participate.",
    },
  ],
  4: [
    {
      id: "colour-dress",
      title: "Invite a colour theme without making participation compulsory",
      category: "Invitations",
      context:
        "A student group plans a St Patrick’s Day discussion with optional green clothing. A guest asks whether they must wear green.",
      intention: "Explain the theme while respecting personal choice.",
      attempt: "You have to wear green or you cannot join.",
      interpretation:
        "The response invents an entry requirement and treats a celebratory association as a compulsory personal expression.",
      response:
        "Green clothing is an optional part of this discussion event. You are equally welcome without it; we can explain the celebration’s background during the session.",
      reason:
        "Separating the event’s theme from admission avoids making colour a test of belonging or belief. This is a hypothetical event arrangement, not a claim about all celebrations.",
      followUp:
        "Guest: I would rather just observe. Host: That is fine; you can choose how much to take part.",
      changedContext:
        "A performance has an agreed costume requirement that participants accepted in advance.",
      changedResponse:
        "For this performance the agreed costume includes a green scarf. If that is difficult, let’s discuss an alternative before rehearsal.",
      changedReason:
        "An explicit prior agreement changes the request. It still calls for a practical conversation, not assumptions about loyalty or identity.",
    },
    {
      id: "colour-access",
      title: "Replace a colour-only instruction",
      category: "Accessibility",
      context:
        "Your event handout says “Follow the green route”. A visitor says they cannot distinguish the coloured lines.",
      intention: "Give equivalent information and improve the handout.",
      attempt: "Just look more carefully; it is green.",
      interpretation:
        "The response blames the visitor and repeats the information that is inaccessible to them.",
      response:
        "Please follow Route B, marked with a triangle, to Room 204. I’ll add those labels to the map so colour is not the only guide.",
      reason:
        "A route name, shape and destination provide usable alternatives. W3C’s colour guidance supports adding information beyond colour; reassurance alone does not solve the communication problem.",
      followUp:
        "Visitor: Is the triangle shown at the stairs too? Host: I’ll check the signs with you.",
      changedContext:
        "The visitor can distinguish the colours but does not know what the route means.",
      changedResponse:
        "The green line marks the route to Room 204; Route B is its printed label.",
      changedReason:
        "Here the missing information is the code’s meaning rather than colour discrimination. Ask what is unclear instead of assigning the same cause to every difficulty.",
    },
    {
      id: "colour-meaning",
      title: "Avoid an unsupported reading of green lighting",
      category: "Interpretation",
      context:
        "You see a green-lit building in a photo with no date or caption. A teammate wants to call it a St Patrick’s Day celebration.",
      intention: "Request evidence before publishing the interpretation.",
      attempt: "It is green, so it must be Irish.",
      interpretation:
        "One visual feature is treated as a complete cultural explanation.",
      response:
        "Green lighting could mark several events. Do we know the date and organiser, or should our caption describe the lighting without naming a celebration?",
      reason:
        "A description is supportable before a cultural identification is verified. The clarification asks for the clues that distinguish a celebration from environmental or decorative uses.",
      followUp:
        "Teammate: The organiser confirms 17 March and the campaign. Student: Then we can name that event and cite the confirmation.",
      changedContext:
        "An environmental club explicitly labels its green display as a recycling campaign.",
      changedResponse:
        "In this display, green is used alongside recycling instructions for an environmental purpose.",
      changedReason:
        "The organiser’s wording narrows the interpretation. The same colour does not transfer one event’s meaning to another.",
    },
    {
      id: "colour-idiom",
      title: "Adapt a celebration idiom to the audience",
      category: "Register",
      context:
        "A close friend texts after exams: “Shall we paint the town red?” You want a quiet evening and do not want the suggested kind of night out.",
      intention:
        "Respond to the figurative invitation and propose an honest alternative.",
      attempt: "What buildings are we painting?",
      interpretation:
        "If sincere, the reply misses the idiom; if sarcastic, it may leave the friend unsure what you actually want.",
      response:
        "Thanks, but I’d prefer a quiet celebration tonight. Would you like to get dinner instead?",
      reason:
        "The reply addresses the intended social invitation rather than the literal colour. It declines an activity without rejecting the friendship or assuming drinking is compulsory.",
      followUp: "Friend: Dinner works. Student: Great—shall we meet at seven?",
      changedContext:
        "You write an invitation for a university noticeboard read by people with different preferences.",
      changedResponse:
        "Join us for a student celebration after exams; the notice gives the time, venue and planned activities.",
      changedReason:
        "An explicit description serves an unfamiliar public audience better than an idiom associated with a particular kind of celebration.",
    },
    {
      id: "colour-flag",
      title: "Explain an official symbol without speaking for every person",
      category: "Public explanation",
      context:
        "A visitor asks what the blue in Kazakhstan’s flag means during your campus display.",
      intention:
        "Give an attributed explanation while allowing individual responses.",
      attempt:
        "Every person in Kazakhstan feels exactly the same when they see blue.",
      interpretation:
        "The explanation turns an official symbolic account into a claim about every individual and every blue object.",
      response:
        "Akorda’s account connects the flag’s sky-blue background with clear sky, peace and well-being. That is an official interpretation; a person may also have their own associations.",
      reason:
        "Attribution identifies whose interpretation is being reported. Distinguishing the flag from an ordinary blue object prevents a symbolic code from becoming a universal colour dictionary.",
      followUp:
        "Visitor: Does a blue jacket mean the same thing? Guide: Not without evidence that its wearer intends that reference.",
      changedContext:
        "A classmate explains their own personal reason for choosing a blue design.",
      changedResponse:
        "For this designer, blue recalls a place they described. We should report that as their explanation.",
      changedReason:
        "A personal account and an institutional interpretation are different evidence sources. Neither automatically explains the other.",
    },
    {
      id: "colour-sensitive",
      title: "Ask about a host’s colour preferences in a sensitive setting",
      category: "Checking expectations",
      context:
        "You are helping design a notice for a remembrance event. You do not know the organisers’ preferred colour or tone.",
      intention: "Check the actual brief before assigning a symbolic meaning.",
      attempt:
        "White always means purity, so I’ll make this bright and celebratory.",
      interpretation:
        "A claimed universal meaning ignores the event’s purpose and the host’s preferences; the tone may feel inappropriate.",
      response:
        "What tone and colours would you like the notice to use? I can prepare a restrained version and a text description for you to review.",
      reason:
        "The question gives the organiser control in a sensitive setting. It avoids inventing a national mourning code or assuming that one interpretation of white suits every audience.",
      followUp:
        "Organiser: Please use our existing event palette and a calm tone. Designer: I’ll follow that brief and ask you to review the wording.",
      changedContext:
        "You have been asked to design a cheerful welcome notice with an approved bright palette.",
      changedResponse:
        "I’ll use the approved bright palette and a welcoming headline, then check the details with you.",
      changedReason:
        "Purpose and an agreed brief support a different choice. Colours work with the event and wording, not as isolated instructions.",
    },
  ],
  5: [
    {
      id: "professor-first",
      title: "Approach your professor for the first time",
      category: "Professor contact",
      context:
        "You are new to a large course and meet the professor outside class. They do not yet know your name or which seminar you attend.",
      intention: "Introduce yourself and find the right time for a question.",
      attempt: "Hey, explain the assignment to me now.",
      interpretation:
        "The greeting assumes familiarity, and “now” presumes time is available before the professor knows the question.",
      response:
        "Hello, Professor Karim. I’m Dana from the Tuesday seminar. I have a question about the comparison task; is now a good time, or should I use your office hours?",
      reason:
        "Name and course identify the interaction. A focused topic and timing check let the professor offer help without being cornered. Use the title or name the person supplies; this is a model, not a rule for every university.",
      followUp:
        "Professor: I have one minute now. Student: Thanks. Does the task require one comparison or two?",
      changedContext:
        "The professor has explicitly invited students to use a first name and starts a scheduled discussion.",
      changedResponse:
        "Hello, Alex. I brought my comparison outline and two questions for our meeting.",
      changedReason:
        "An expressed preference and an agreed appointment change address and timing. Respect can be shown through preparation rather than unnecessary formality.",
    },
    {
      id: "professor-afterclass",
      title: "Ask a brief question when others are waiting",
      category: "Professor contact",
      context:
        "After class, several students are waiting. Your question would need ten minutes of explanation.",
      intention:
        "Secure an appropriate discussion without occupying the queue.",
      attempt: "I have a quick question. [You begin a ten-minute account.]",
      interpretation:
        "Calling a long request “quick” hides the actual time commitment and prevents others from planning.",
      response:
        "My question needs a longer discussion of my draft. Could I book an office-hour slot rather than take time while others are waiting?",
      reason:
        "A realistic estimate respects shared access. Being polite includes making the size of the request visible, not only adding “please”.",
      followUp:
        "Professor: Bring the draft tomorrow. Student: Thank you; which section should I prepare first?",
      changedContext:
        "The question is a genuine ten-second check of a printed room number.",
      changedResponse:
        "Could I check whether tomorrow’s seminar is in Room 204?",
      changedReason:
        "A small, specific question may fit the immediate setting. The distinction concerns the burden of the request, not a ban on speaking after class.",
    },
    {
      id: "professor-office",
      title: "Use office hours with a specific difficulty",
      category: "Seeking help",
      context:
        "You have read the instructions and attempted the task but cannot connect an example to the analysis method.",
      intention: "Ask for guidance while showing what you have already tried.",
      attempt: "I do not understand anything. Please do the first part for me.",
      interpretation:
        "The professor cannot identify the difficulty, and the request can sound like a transfer of the assessed work.",
      response:
        "I can identify the literal meaning in this paragraph, but I’m unsure how to justify the connotation. Here is my attempt. Could you help me check the evidence?",
      reason:
        "The contrast between what you can do and where you are stuck gives the teacher a teachable problem. An attempt supports feedback without asking them to author the answer.",
      followUp:
        "Professor: Which word supports that reading? Student: I chose “victory”; could its positive evaluation be the clue?",
      changedContext: "You have not yet read the task instructions.",
      changedResponse:
        "I’ll read the brief and note the part I cannot resolve before requesting a detailed meeting.",
      changedReason:
        "Preparation may answer basic questions and makes the eventual request more useful. If access to the brief itself is the problem, ask directly for that access.",
    },
    {
      id: "professor-extension",
      title: "Request an extension before the deadline",
      category: "Deadlines",
      context:
        "The submission deadline is Friday. On Wednesday, an unexpected commitment means you may need until Monday. You have not checked the course’s extension process.",
      intention: "Ask about a permitted route without announcing permission.",
      attempt: "I will send it Monday. Thanks for understanding.",
      interpretation:
        "The message presents a change as already approved and may bypass the actual process.",
      response:
        "I may be unable to meet Friday’s deadline. Could you tell me the extension process for this course? If a request is permitted, I would like to ask for Monday and can explain the relevant circumstances privately.",
      reason:
        "The request distinguishes a personal need from institutional permission. A proposed date helps planning; the course policy, not a polite phrase, determines whether an extension can be granted.",
      followUp:
        "Professor: Use the course request form. Student: Thank you; I’ll follow that process and wait for the decision.",
      changedContext: "The deadline has already passed without approval.",
      changedResponse:
        "I missed Friday’s deadline and have not received an extension. Could you advise which late-submission process applies?",
      changedReason:
        "After the deadline, acknowledge the actual status rather than present a retroactive assumption of permission. Do not invent a penalty or promise an exception.",
    },
    {
      id: "professor-absence",
      title: "Ask about a missed class without devaluing it",
      category: "Seeking help",
      context:
        "You missed a seminar and want to catch up. The course has a shared materials page.",
      intention:
        "Find the learning task and any information not in the materials.",
      attempt: "Did I miss anything important?",
      interpretation:
        "The wording can imply that the session might not have contained worthwhile work.",
      response:
        "I missed Tuesday’s seminar and have checked the shared slides. Could you tell me whether there was a task or discussion point I should also catch up on?",
      reason:
        "The wording acknowledges that learning took place and shows an effort to use available resources. It asks for the gap rather than an entire repeat lesson.",
      followUp:
        "Professor: Complete the case notes with a partner. Student: Thank you; I’ll arrange that and ask if I still have a specific question.",
      changedContext: "You cannot access the shared materials at all.",
      changedResponse:
        "I cannot open the seminar materials with my course account. Which access route should I use?",
      changedReason:
        "The immediate issue is access, so a precise request is more useful than pretending to have checked inaccessible slides.",
    },
    {
      id: "professor-disagree",
      title: "Disagree with an interpretation during a seminar",
      category: "Disagreement",
      context:
        "A professor offers one interpretation of a poster. You have a different reading supported by a visible feature.",
      intention:
        "Contribute an alternative without either attacking authority or hiding your argument.",
      attempt: "No, that is wrong. You did not understand it.",
      interpretation:
        "The reply evaluates the person’s competence rather than making the competing evidence available.",
      response:
        "Could the basket also suggest everyday household work? I’m reading it that way because of the vegetables and domestic setting. How would that fit with your interpretation?",
      reason:
        "The response states a real alternative and gives evidence. The question invites comparison; it need not imply that you must agree because of status.",
      followUp:
        "Professor: That reading could support the campaign’s message. Student: Then I’ll explain both and show the evidence for each.",
      changedContext:
        "There is an urgent factual correction needed to prevent the group using the wrong submission date.",
      changedResponse:
        "The brief lists Friday, not Thursday. Could we check the date before everyone makes a plan?",
      changedReason:
        "A direct, checkable correction may be more useful than heavily hedging a clear detail. Urgency changes the balance between brevity and mitigation.",
    },
    {
      id: "professor-grade",
      title: "Ask about a mark through evidence",
      category: "Feedback",
      context:
        "Your rubric sheet appears to show 3 + 4 + 2 points, but the recorded total is 8. You want a check, not preferential treatment.",
      intention: "Clarify a possible calculation discrepancy.",
      attempt: "I need a higher grade. Change it.",
      interpretation:
        "The request treats a desired outcome as evidence and may sound like bargaining for special treatment.",
      response:
        "Could we check the total on my rubric? I read the three entries as 3, 4 and 2, which sum to 9, but the recorded total is 8. I may be reading one entry incorrectly.",
      reason:
        "A precise discrepancy can be investigated. Acknowledging a possible reading error leaves room for explanation without surrendering the factual question.",
      followUp:
        "Professor: Let me check the entry. Student: Thank you; I can bring the marked sheet.",
      changedContext:
        "The total is correct, but you do not understand why the analysis received a lower score.",
      changedResponse:
        "Could you show me which part of my explanation did not meet the evidence criterion and how I could improve it next time?",
      changedReason:
        "An interpretive feedback request needs rubric-based explanation, not a calculation argument or a guarantee of a changed mark.",
    },
    {
      id: "professor-followup",
      title: "Follow up without assuming that silence means refusal",
      category: "Follow-ups",
      context:
        "You sent a meeting request. The stated response window has passed, and a project decision is due soon.",
      intention: "Check the request and communicate a real time constraint.",
      attempt: "Why are you ignoring me? Answer immediately.",
      interpretation:
        "The message assigns intention to silence; the recipient may have missed it, been away or needed more information.",
      response:
        "I’m following up on my meeting request about the project scope. The planning decision is due on Thursday; if a meeting is not possible, could you suggest the appropriate next step?",
      reason:
        "Topic and deadline help the recipient prioritise without an accusation. If the stated response window has not passed, an immediate repeat message is usually unnecessary unless the situation has genuinely changed.",
      followUp:
        "Professor: I am unavailable this week; contact the course tutor. Student: Thank you, I’ll use that route.",
      changedContext:
        "You have just sent the first message and there is no urgent deadline.",
      changedResponse:
        "Check the course’s response expectations and allow that window before sending a follow-up.",
      changedReason:
        "Timing is part of the request’s burden. There is no universal number of hours that makes every silence rude.",
    },
    {
      id: "professor-recommendation",
      title: "Ask for a recommendation with room for refusal",
      category: "Requests",
      context:
        "You need a recommendation for an application in three weeks. The professor taught you last semester but may not remember your work.",
      intention:
        "Ask whether they can provide a suitable reference and supply the information needed.",
      attempt: "I listed you as my referee. The letter is due tomorrow.",
      interpretation:
        "The message assumes consent and imposes a large task with almost no preparation time.",
      response:
        "Would you be willing to write a recommendation for this application, due on 28 March? I can send the criteria, my course work and a short summary. I understand if your schedule does not allow it.",
      reason:
        "Consent, a clear deadline and relevant materials make the work visible. Do not imply that a title or prior teaching relationship obliges someone to recommend you.",
      followUp:
        "Professor: Send the criteria first so I can decide. Student: Thank you; I’ll send them and wait for your confirmation.",
      changedContext:
        "The deadline is tomorrow and you have no prior agreement.",
      changedResponse:
        "Explain the short notice honestly and ask whether it is feasible, while preparing another permitted application route.",
      changedReason:
        "Greater urgency does not create entitlement. Acknowledge the constraint rather than concealing it or naming a referee without consent.",
    },
    {
      id: "professor-private",
      title: "Move a personal issue out of a public conversation",
      category: "Privacy",
      context:
        "At the end of a group consultation, you need to ask about circumstances affecting attendance but do not want classmates to hear the details.",
      intention: "Find a private, appropriate communication channel.",
      attempt:
        "I will explain all my personal details here so you have to decide now.",
      interpretation:
        "Public disclosure can pressure both the student and professor and may not be the right route for a decision.",
      response:
        "I have a personal matter affecting attendance. Could you tell me the appropriate private channel or student-support process? I do not want to discuss the details in the group.",
      reason:
        "The request identifies the practical issue while setting a boundary. A professor can explain the relevant route; a classroom dialogue should not invent policy or require disclosure.",
      followUp:
        "Professor: Send a private request through the course process. Student: Thank you; I’ll use that route.",
      changedContext:
        "The issue is a public clarification about whether everyone must attend the same workshop.",
      changedResponse:
        "Could you confirm which workshop sessions are required for the whole class?",
      changedReason:
        "A shared procedural question can be asked publicly; no personal account is needed. Audience and information sensitivity change the channel.",
    },
  ],
  6: [
    {
      id: "writing-email",
      title: "Write a first email that makes the request answerable",
      category: "Professor email",
      context:
        "You have not met the lecturer. You need to clarify whether your comparison should use one source or two.",
      intention:
        "Obtain a focused answer without requiring the reader to reconstruct the course and task.",
      attempt: "Subject: HELP!!! Message: I don’t get it. Send me everything.",
      interpretation:
        "The subject hides the topic, the message supplies no course context, and the request is too broad to answer efficiently.",
      response:
        "Subject: Cultural English seminar — comparison task. Dear Professor Karim, I’m Dana from Tuesday’s group. Should the comparison use two authentic sources, or may one source and a local example meet the task? Thank you, Dana.",
      reason:
        "Course, task and a precise alternative reduce the reader’s work. A professional greeting suits this first contact; copying a formal template without a specific question would still be unhelpful.",
      followUp:
        "Lecturer: One source and a local example are acceptable if both are analysed. Student: Thank you; I’ll make that distinction clear.",
      changedContext:
        "A classmate who knows your project asks the same question in the group chat.",
      changedResponse:
        "Do we need two sources, or one source plus our local example? I’m checking the brief now.",
      changedReason:
        "Shared context permits a shorter message. The underlying question stays precise even when the genre and greeting change.",
    },
    {
      id: "writing-peer",
      title: "Criticise a draft without publicly judging the writer",
      category: "Peer review",
      context:
        "A classmate shares a draft label containing “All British people use indirect requests”. You are commenting in the shared document.",
      intention: "Identify the unsupported scope and propose a revision.",
      attempt: "This is ignorant. You clearly know nothing about the topic.",
      interpretation:
        "The comment attacks identity and makes an evidence problem harder to discuss.",
      response:
        "This sentence seems broader than the evidence supports. Could we describe the particular dialogue and relationship instead of “all British people”? For example: “In this office-hour exchange, the student uses an indirect request.”",
      reason:
        "The feedback targets a revisable sentence, explains the issue and supplies a bounded alternative. Academic politeness does not require pretending that the unsupported claim is acceptable.",
      followUp:
        "Writer: Should I delete every comparison? Reviewer: Keep comparisons tied to identifiable contexts and sources.",
      changedContext:
        "The issue concerns a private interpersonal disagreement rather than a sentence everyone is editing.",
      changedResponse:
        "Ask for a private conversation and describe the specific interaction rather than leaving a personal accusation in the public document.",
      changedReason:
        "Public text feedback and a personal dispute need different channels. The visibility of a comment affects its interpersonal cost.",
    },
    {
      id: "writing-scope",
      title: "Report limited feedback without turning it into proof",
      category: "Claims and evidence",
      context:
        "In an invented teaching dataset, nine of twelve workshop participants gave positive feedback. There was no comparison group or learning test.",
      intention:
        "Report the observation and an appropriately bounded interpretation.",
      attempt:
        "The workshop proves that all students learn best through repair activities.",
      interpretation:
        "Satisfaction in one small group is treated as evidence of universal learning superiority.",
      response:
        "Nine of the twelve respondents gave positive feedback on this workshop. This suggests that the format was acceptable to most respondents; it does not establish learning gains or show that it is the best method.",
      reason:
        "The revised paragraph distinguishes the observed count, population and interpretation. “Suggests” cannot compensate for inventing an outcome that was never measured.",
      followUp:
        "Tutor: How could you evaluate learning? Writer: Compare explanations before and after the task using stated criteria, and report the design’s limits.",
      changedContext:
        "You have no feedback data at all and are proposing a future workshop.",
      changedResponse:
        "The activity is intended to support cultural interpretation; we would need learner evidence to evaluate whether it does.",
      changedReason:
        "A proposal states an aim and evaluation plan, not a result. All numbers in this example are explicitly illustrative.",
    },
    {
      id: "writing-feedback",
      title: "Clarify written feedback that sounds optional",
      category: "Clarification",
      context:
        "Your tutor comments “You might want to narrow this claim” on a draft. You are unsure whether revision is expected.",
      intention:
        "Check the action required instead of reading a hedge as lack of importance.",
      attempt: "The tutor said “might”, so I can ignore it.",
      interpretation:
        "A softened recommendation is treated as merely decorative, though it may identify a serious evidence problem.",
      response:
        "Do you mean that I should restrict the claim to the participants in this example? I can revise the sentence and state the limitation explicitly.",
      reason:
        "The reply tests a specific interpretation and proposes an action. Written academic feedback may soften criticism while still asking for a substantial change; the comment’s context matters.",
      followUp:
        "Tutor: Yes, the current wording is too general. Writer: I’ll name the group and remove the unsupported comparison.",
      changedContext:
        "The tutor explicitly says that two alternative structures are equally acceptable.",
      changedResponse:
        "I’ll choose the structure that best fits my argument and explain the choice.",
      changedReason:
        "A clearly stated option is different from an indirectly phrased correction. Do not assume every cautious phrase conceals a command.",
    },
    {
      id: "writing-coauthor",
      title: "Disagree with a coauthor about the strength of a conclusion",
      category: "Collaboration",
      context:
        "Your group is drafting a report. One person wants “This method is always effective”; the group has only one classroom example.",
      intention:
        "Negotiate a defensible claim and keep the joint decision visible.",
      attempt: "I am the best writer, so we will use my sentence.",
      interpretation:
        "The reply claims personal authority instead of addressing the evidence and shared authorship.",
      response:
        "Our evidence covers one classroom example. Could we use “may support interpretation in this task” and state what we would need to test a wider claim?",
      reason:
        "The suggestion ties authorial stance to scope and gives the team a choice it can justify. The report’s voice should reflect the evidence, not the loudest member.",
      followUp:
        "Coauthor: That sounds too weak. Writer: We can be definite about what we designed, while remaining cautious about effects we have not measured.",
      changedContext:
        "The sentence reports a directly verifiable feature of the project, such as its number of modules.",
      changedResponse: "The website contains six modules.",
      changedReason:
        "A checked design fact does not need “possibly” or “might”. Excessive hedging can obscure information that is known.",
    },
    {
      id: "writing-channel",
      title:
        "Choose private email rather than reply-all for a personal request",
      category: "Audience and channel",
      context:
        "The lecturer sends a class-wide email about deadlines. You need to ask about your own circumstances.",
      intention:
        "Ask the right person without sharing private details with the class.",
      attempt:
        "Reply all: Here are my personal circumstances; please decide about my deadline.",
      interpretation:
        "The message discloses information to an unintended audience and may not follow the course’s request process.",
      response:
        "Start a private message or use the stated request form: “I have a question about the deadline process for my situation. Which route should I use?”",
      reason:
        "The audience and decision process matter as much as tone. George Mason’s email guide specifically distinguishes a private response from replying to the whole class; local procedures still control the request.",
      followUp:
        "Lecturer: Please use the course form. Student: Thank you; I’ll submit the relevant information there.",
      changedContext:
        "The lecturer asks everyone to reply to a shared thread with a topic preference.",
      changedResponse:
        "Reply to the shared thread with the requested topic preference only.",
      changedReason:
        "A public coordination task can appropriately use a group channel. It does not justify adding unrelated personal information.",
    },
  ],
};
