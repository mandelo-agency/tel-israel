*Please **rate the new Quick notes tab** by taking a [short survey](https://google.qualtrics.com/jfe/form/SV_5bXzKQfylMIhSXc?confid=io_J1L-mCNjc8tXwHmdbDxISOAIIigIgABgDCA&entryPoint=footerQuickNotes&isGoogler=False&lang=en-US).*

## 

## **Dev Catch Up \#2 \- Learnings for future projects & New CMS🍻 standard**

Nov 20, 2026  
[Jan Barend den ouden](mailto:janbarend@mandelo.nl) [Dick Stijnen](mailto:dick@mandelo.nl) [Eugene Cilliers](mailto:eugene@mandelo.nl) [Peter Vermaas](mailto:peter@mandelo.nl)

Project Companion review covered backend structural challenges, with AI boilerplate standardization prioritized.

## **Companion project development and CMS structuring**

* Eugene noted that rapid AI-driven development of the Companion project caused backend tracking challenges.  
* Unmonitored AI backend generation in Strapi caused severe structural confusion and migration difficulties.  
* The language translation feature functioned exceptionally well by defaulting back to the primary language.

## **Frontend architecture and UI component consistency**

* Peter found the frontend frustrating due to AI retyping standard HTML tags and creating redundant structures.  
* AI generated inconsistent animation easings and durations across different components throughout the project.  
* Establishing a baseline homepage template and strict wireframing rules improves future component reuse.

## **Client review and project status**

* Adnan expressed positive feedback during the review meeting, considering the frontend ready for launch.  
* Client-requested changes were handled efficiently through AI integration during the final stages.  
* Additional unassigned requests and locked page features were successfully shifted to the phase 2 backlog.

## **Postmortem insights and repository optimization**

* Compiling individual friction point documents from AI chats highlights recurring challenges for future planning.  
* Custom Strapi layouts and visual cues are necessary to streamline future client handovers.  
* Automated GitHub foundation checks rapidly depleted free minutes and created excessive notification emails.

## **Next steps**

- [ ] \[Eugene Cilliers\] Collect Friction Points: Gather feedback from all AI project chats regarding issues and friction points. Consolidate these insights into a central project document.  
- [ ] \[The group\] Develop Skills Documentation: Aggregate all individual friction documents into a single master report. Write new AI skills based on these findings to address recurring issues.  
- [ ] \[Eugene Cilliers\] Update Project Boilerplate: Incorporate new skills and standardized Strapi structures into the current project boilerplate. Include communication preferences and new system rules in the template.  
- [ ] \[Eugene Cilliers\] Improve CMS Visuals: Implement visual cues for Strapi content blocks to simplify navigation and management. Enable image selection in component settings for automatic display.  
- [ ] \[Eugene Cilliers\] Investigate Skateboards: Investigate information regarding Real skateboards.

**Want to see more?** [View the full notes]()  
Tip: You can always access your full notes from the left sidebar.

*You should review Gemini's notes to make sure they're accurate. [Get tips and learn how Gemini takes notes](https://support.google.com/meet/answer/14754931)*  
Nov 20, 2026

## **Dev Catch Up \#2 \- Learnings for future projects & New CMS🍻 standard**

Invited [Jan Barend den ouden](mailto:janbarend@mandelo.nl) [Dick Stijnen](mailto:dick@mandelo.nl) [Eugene Cilliers](mailto:eugene@mandelo.nl) [Peter Vermaas](mailto:peter@mandelo.nl)

Attachments [Dev Catch Up \#2 - Learnings for future projects & New CMS🍻 standard](https://calendar.google.com/calendar/event?eid=MDF1cmM0YjJ1dnQybTZicmNxZ3FmcDdjZ2wgamFuYmFyZW5kQG1hbmRlbG8ubmw)

Meeting records [Transcript](https://docs.google.com/document/d/1v_7Ot0-sv4e0qXzHllG4FDsRY8rAf6B7uBN12qWWBpg/edit?usp=drive_web&tab=t.y7x6mi6122k7) 

### **Summary**

Project Companion review covered backend structural challenges, with AI boilerplate standardization prioritized.

**Backend and Frontend Challenges**  
Unsupervised AI agents created custom items under the pages collection instead of proper collection types, causing migration issues. Frontend development suffered because code was frequently retyped instead of reusing components.

**Standardizing AI and Boilerplates**  
Gathering pain points into a shared markdown file is a smart strategy to compare outputs and improve future builds. Standardizing rules within the boilerplate will refine future project outputs.

**Managing Scope and Future Goals**  
The team decided to funnel extra features into a phase 2 list. Goals for the upcoming week include updating the project boilerplate and standardizing content types.

### **Decisions**

## Aligned

* **Friction documentation for boilerplate skill updates** The team agreed to document individual developer friction points and incorporate them into new skills for the project boilerplate.

* **Default structural baseline for Strappy CMS** The group agreed that future projects will start with a predefined Strappy structure including left-hand navigation, content types, and site settings.

* **Consistent motion and easing rule enforcement** The participants agreed to establish a motion markdown skill defining default easing and duration rules for all new components.

### **Next steps**

- [ ] \[Eugene Cilliers\] Collect Friction Points: Gather feedback from all AI project chats regarding issues and friction points. Consolidate these insights into a central project document.

- [ ] \[The group\] Develop Skills Documentation: Aggregate all individual friction documents into a single master report. Write new AI skills based on these findings to address recurring issues.

- [ ] \[Eugene Cilliers\] Update Project Boilerplate: Incorporate new skills and standardized Strapi structures into the current project boilerplate. Include communication preferences and new system rules in the template.

- [ ] \[Eugene Cilliers\] Improve CMS Visuals: Implement visual cues for Strapi content blocks to simplify navigation and management. Enable image selection in component settings for automatic display.

- [ ] \[Eugene Cilliers\] Investigate Skateboards: Investigate information regarding Real skateboards.

### **Details**

**Project Companion Progress and Backend Structural Challenges**: Eugene Cilliers noted that while the Companion project built up quickly, control over the backend was lost because AI agents added custom items under the pages collection rather than proper collection types, causing migration issues. Dion and Companion pressured the team for CMS access over the weekend, leading Eugene Cilliers to struggle with untangling the messy backend structure because AI took the lead without adequate supervision. Jan Barend den ouden and Peter were amazed by the current structure despite the rapid, roller-coaster development process ([00:02:29](#00:02:29)) ([00:06:12](#00:06:12)).

---

**AI Code Generation Volume and Friction Documentation**: Eugene Cilliers explained that using AI causes participants to read a massive amount of pull requests and code, leading to burnout where changes are hastily approved with a thumbs up just to move forward ([00:10:13](#00:10:13)). To prevent recurring problems, Eugene Cilliers planned to instruct all AI agents to review chat logs, extract friction points into markdown documents, and compile them into a shared repository to update project skills and boilerplates ([00:04:21](#00:04:21)) ([00:16:08](#00:16:08)). Jan Barend den ouden agreed that gathering these pain points into a shared markdown file is a smart strategy to compare outputs and improve future builds ([00:17:14](#00:17:14)) ([00:32:05](#00:32:05)).

---

**Strapi Layout Improvements and Component Reusability**: Eugene Cilliers stated that future projects should start with a structured Strapi layout including content types, filtering types, and site settings rather than letting agents build custom hierarchies. Eugene Cilliers expressed frustration with handovers and client training, noting that Strapi layouts should avoid standard two-column restrictions in favor of full, one-third, and two-third columns that mirror the frontend ([00:11:23](#00:11:23)). Additionally, section images should be dynamically uploadable via backend settings rather than hardcoded ([00:44:04](#00:44:04)).

---

**Frontend Development Challenges and Component Duplication**: Peter found the frontend frustrating because code was frequently retyped with new tags, divs, and structures for global elements like tags and buttons instead of reusing components ([00:13:58](#00:13:58)). Jan Barend den ouden added that wireframing issues caused Figma nodes to replace design content with unnecessary new styling, and changes made one day would frequently revert the next. Jan Barend den ouden and Eugene Cilliers agreed that starting with a near-perfect homepage template and planning component scope over two or three days would prevent agents from creating disparate styling across pages ([00:15:03](#00:15:03)) ([00:18:14](#00:18:14)).

---

**Animation Easing Consistency Across Components**: Jan Barend den ouden pointed out that components used inconsistent animation timings and easing, with AI frequently generating randomized easing and durations ([00:21:54](#00:21:54)). Eugene Cilliers agreed that AI performs poorly with motion easing unless constrained. Jan Barend den ouden suggested establishing a default ease-in and ease-out or smooth motion rule, comparable to Tailwind, so agents reuse standardized durations and motion guidelines across all new components ([00:23:00](#00:23:00)).

---

**Handling Client Changes and Managing Scope**: Eugene Cilliers highlighted that handling client changes through AI worked exceptionally well by pushing updates to Mondays and syncing every ten minutes, significantly reducing stress compared to manual updates. Because development time is reduced, Eugene Cilliers and the team easily accepted feature requests but ultimately decided to funnel extra features into a phase two list, which already includes a built-in page-locking warning system ([00:26:45](#00:26:45)).

---

**AI Communication Preferences and Boilerplate Standardization**: Eugene Cilliers noted that AI output depends entirely on proper guidance, user expectations, and communication styles. To address this, Eugene Cilliers suggested adding personal communication preference files into the mono repository boilerplate so agents understand how to communicate concisely without bloating information. Jan Barend den ouden concurred that standardizing these rules within the boilerplate will refine future project outputs ([00:30:31](#00:30:31)).

---

**Git Commit Quality and GitHub Foundation Check Constraints**: Eugene Cilliers praised AI-generated commit messages for providing precise, pinpointed timestamps and decisions that far exceed manual commit logging ([00:34:21](#00:34:21)). However, GitHub foundation checks depleted the free minute allocation within the first two days, generating excessive error emails, prompting Jan Barend den ouden and Eugene Cilliers to rethink the strategy and potentially integrate checks for reusable components directly into GitHub ([00:12:30](#00:12:30)) ([00:35:39](#00:35:39)). Eugene Cilliers estimated that refining the boilerplate and atomic design system can improve future project efficiency by eighty percent ([00:37:39](#00:37:39)).

---

**Meeting with Adnan Regarding Project Status**: Jan Barend den ouden shared details from a meeting held earlier that day with Adnan and Peter regarding QA design and block creation misunderstandings. Jan Barend den ouden reported that Adnan was very positive and chill about the project, considering the frontend ready for launch while viewing CMS refinements as the primary remaining focus ([00:41:48](#00:41:48)). Eugene Cilliers was pleased to hear this positive feedback ([00:43:03](#00:43:03)).

---

**Boilerplate Updates and Next Week Objectives for Strapi**: Eugene Cilliers outlined goals for the upcoming week to update the project boilerplate, including standardizing Strapi left-hand columns, adding icon customization, and enabling section images to be uploaded through backend settings for clear visual cues ([00:43:03](#00:43:03)). Jan Barend den ouden noted that recent updates ensure the latest version images are displayed correctly ([00:44:04](#00:44:04)).

*You should review Gemini's notes to make sure they're accurate. [Get tips and learn how Gemini takes notes](https://support.google.com/meet/answer/14754931)*

*How is the quality of **these specific notes?** [Take a short survey](https://google.qualtrics.com/jfe/form/SV_5bXzKQfylMIhSXc?confid=io_J1L-mCNjc8tXwHmdbDxISOAIIigIgABgDCA&detailLevel=standard&hasImages=False&entryPoint=footerMain&isGoogler=False&lang=en-US) to let us know your feedback, including how helpful the notes were for your needs.*

Nov 20, 2026

## **Dev Catch Up \#2 \- Learnings for future projects & New CMS🍻 standard \- Transcript**

### **00:00:46**

**Eugene Cilliers:** Hey,

**Jan Barend den ouden:** Amen.

**Eugene Cilliers:** it's it's so weird to see you in a polar neck cuz it's so hot this side. I I I start to feel like very hot if I even just see you wearing something as warm as that. I think it's here about 26 degrees C. Do Do you guys um measure in degrees Celsius or Fahrenheit? I agree. Okay.

**Jan Barend den ouden:** Do you agree?

**Eugene Cilliers:** Do you agree, Jan? Hey,

**Jan Barend den ouden:** Agree.

**Eugene Cilliers:** how's it? It looks so nice outside actually.

**Jan Barend den ouden:** Well, actually it is like one of the days the sun shines. Like yesterday,

**Eugene Cilliers:** But okay.

**Jan Barend den ouden:** the day before it was all rain, but now uh yeah.

**Eugene Cilliers:** But why is it so blurry?

**Jan Barend den ouden:** Uh, that made my settings.

**Eugene Cilliers:** It's very blurry. It's quite blurry in Amsterdam. Oh, there we go.

**Jan Barend den ouden:** does do something. So you

### **00:02:29** {#00:02:29}

**Eugene Cilliers:** Are those uh real um tulips behind Peter?

**Jan Barend den ouden:** Yeah. No,

**Eugene Cilliers:** Okay.

**Jan Barend den ouden:** they wouldn't be hanging like this if they were real. They will be hanging if they were real.

**Eugene Cilliers:** Okay. Now I can see they're f

**Jan Barend den ouden:** Yeah, I think so.

**Eugene Cilliers:** Yeah. So, we're almost there with companion. Yeah.

**Jan Barend den ouden:** Yes.

**Eugene Cilliers:** How did you guys find that uh the the process

**Jan Barend den ouden:** Well, I think you've learned a lot.

**Eugene Cilliers:** really

**Jan Barend den ouden:** Yeah. What can I say? Well, I think we we learned a lot in in a short period of time. I'm I'm quite amazed how how much we've built in in like that much time.

**Eugene Cilliers:** Yeah.

**Jan Barend den ouden:** It's it's been it's also been like a really a bit of a roller coaster like how fast it goes and everything.

**Eugene Cilliers:** Yeah. For for me, the only thing that I noticed and I I've said this before is um I completely lost track of the back end because you look at the front end and cool, it's connected to to the CMS and I never checked how the back end was set up and then um certain agents decided to to add stuff under pages collection and then it become a bit of a um a a confusion almost and then I tried to clean up the

### **00:04:21** {#00:04:21}

**Eugene Cilliers:** CMS and just have some structure and then the agent did something very custom instead of doing those drop downs in the left hand everything belonged to pages even resources like everything was a page type resources news and everything but anyway so he completely acted somehow to do those and then it was a huge mission to get all of those migrated into the um into collection types and so on. So I think the only thing that um needed more attention was the um how we structure strappy and then if there any front end issues um then we should also change whatever is needed for those front end issues. Um, yeah. I don't know. I I'm almost thinking that we all need to ask all of our agents what was friction points. Um, and we add like a a a Eugene friction, JB friction, Peter friction document. Uh, we uh put it onto a repo and let agents check all of that out, you know. Um because I've got a lot of chats on companion because eventually your chat gets full you know so and that way we can set up skills for the next project so that we never run into that because quite a lot of time went into frictions doing redoing stuff cuz I always feel like it's cool leave it like that AI would sort it out afterwards but it actually wastes a shitload of time even if AI does it wrong and even if AI corrects it,

### **00:06:12** {#00:06:12}

**Eugene Cilliers:** you know. Um,

**Jan Barend den ouden:** Yeah,

**Eugene Cilliers:** so yeah,

**Jan Barend den ouden:** there

**Eugene Cilliers:** and and taking everything from client as an example, the team where it's uh you could only select one thing to a team member, that doesn't make sense. We would never do it that way. And the AI should know that as well. And it needs to be part of the skill for AI to to not do s\*\*\* like that. Hey,

**Jan Barend den ouden:** Yeah, I agree. And um I think you also like saved us a bit with the CS side like you did it in like a really short period of time before showing it to the customer. And I think it uh was really nice and um if I say so myself and Peter I think we uh we were amazed about the current structure and looking forward to implement Yeah.

**Eugene Cilliers:** I think it looks like now is good, but um Dion and everybody from Companion Pressured us quite a bit to get um to that they need CMS access because they needed to start working in the CMS and I was like battling

### **00:07:27**

**Jan Barend den ouden:** Yeah.

**Eugene Cilliers:** with it over the weekend, but I started too late. I didn't know how much time it's actually going to take AI. even if I've got the best AI models and everything in place, I was behind. So, the first meeting it was like still a mess,

**Jan Barend den ouden:** Heat.

**Eugene Cilliers:** you know, it um and I couldn't really show them stuff because I didn't have a grip on it because I let AI take the lead on that. And that that's one thing where where AI can sort of make you feel like you get pie in your face, you know, oh, you only relied on AI and yeah, that so that that to me was actually a bit scary to see, okay, cool. I lost control a bit, you know. Um, and but by not checking this because it's boring. We don't check that's the boring part the back end you know we check the front end feels smooth and stuff like that. So yeah, and and I think what we need to do um is all of that needs to be added to the boiler plate, skills and everything um added to the to the current boiler plate and then as well as I've added a shitload of stuff to phase two like to two factor authentication um on the site and just a few things that that we can also always add by default to the template.

### **00:09:02**

**Eugene Cilliers:** And the the um language translation thing also works very nicely. The fact that it defaults back back to English uh to the it defaults back to the to the um primary language always unless you translate it or unless you create a separate page for it. Um I think that works really it works. So amazing. Um, so yeah, I think for all of uh the or for the boiler plate to to contain everything like an every of this project, the next one is probably going to go a lot smoother. Um,

**Jan Barend den ouden:** Yeah. Yeah,

**Eugene Cilliers:** so yeah.

**Jan Barend den ouden:** I agree. I agree. And I've also made a mistake for not updating you uh sooner with the CMS because I already did some optimizing but I didn't like mention it in the whole team. I think it was

**Eugene Cilliers:** No, I think you did actually. But I think um while we're in the thicks of it, you read so much because think about it.

### **00:10:13** {#00:10:13}

**Eugene Cilliers:** We read much so much more actually than we did in the past in short periods of time. you read stuff with AI people think it's less but it's actually a shitload more. So by the end of the day we with where we used AI you read a shitload and you get frustrated and eventually you get you're like f\*\*\* I can't write read PR-58 is this and this and this and then you just can't anymore. you can't read that s\*\*\* and then it's like thumbs up, cool, whatever goes, you know, we can always fix it later. And um that's why I think it's very important to to gather. It's actually f\*\*\*\*\*\* great that we had friction on this project and that the client's not pissed off, you know? It's it's great because now we can improve and prevent um frictions going forward. So, we're after this, if we do it properly and make sure that we document all of the s\*\*\* we've had,

**Jan Barend den ouden:** Yeah.

**Eugene Cilliers:** um, the next one is going to like go super smooth.

### **00:11:23** {#00:11:23}

**Eugene Cilliers:** Um I also think that the project should probably start off with a structure you know um in strappy like you know the left hand nav where we've got the content types we've got the filtering type of stuff and we've got the

**Jan Barend den ouden:** He Sure.

**Eugene Cilliers:** site settings we start off with that and that's what agents needs to then build on

**Jan Barend den ouden:** Yeah.

**Eugene Cilliers:** um and I think also it would be cool to to Um on Strappy itself, what always annoyed me is you've got these two two column layout things. It's like one one and then you get a little bit confused that I think um probably we'll be able to also add to the bootstrap so that agents can add a full column for something a third column and then a two/3 column for that strappy data so that you can exactly see what it's uh so that it more or less looks like the front end and that that also helps to connect things because the way

**Jan Barend den ouden:** Thank you.

**Eugene Cilliers:** I see It is I hate hand and overs.

### **00:12:30** {#00:12:30}

**Eugene Cilliers:** I I I really do. I I always have, you know, to do um training for clients, showing them through the back end. I've always hated it. And back in the day, I improved WordPress that I didn't hate it that much because I really polished it so that it is nice. Um uh uh I and I I think the the same needs to be for this is that it needs to be very uh it shouldn't even be nerve-wracking a little bit to show show client the back end showing them how simple it works and so on you know and yeah I definitely think we can we can get there Um

**Jan Barend den ouden:** Yes,

**Eugene Cilliers:** yeah, there's been a lot of like merging and oh another thing also that was an issue is the um uh the uh foundation checks um where the budget immediately was depleted and so on in in GitHub and then we had to manually do stuff. That also needs a new strategy. Um, I don't know if your agents squashed and merged everything by themselves or that you pressed the button cuz some agents are full of s\*\*\*, some not.

### **00:13:58** {#00:13:58}

**Eugene Cilliers:** I know my codeex for some f\*\*\*\*\*\* reason doesn't know how to press that button or yeah there's some policy in place that it can't do that but my claude goes in and do does does it thing but yeah and in terms of the front end

**Jan Barend den ouden:** Yeah.

**Eugene Cilliers:** Peter how how did you find the front end

**Jan Barend den ouden:** um quite frustrating I have to say because

**Eugene Cilliers:** okay Yeah.

**Jan Barend den ouden:** um there was a a bunch of uh code where it just retyped everything. So we had like an a tag that's globally used everywhere and everywhere it was a new tag, new div, new structure, new.

**Eugene Cilliers:** I really

**Jan Barend den ouden:** That's one thing that and also a bit of like I don't know but I change stuff and the next day it's it's back there again. I I have some examples of that too. But yeah,

**Eugene Cilliers:** Okay.

**Jan Barend den ouden:** I I don't know. It's the the I think the fine tuning structure needs to be different too.

### **00:15:03** {#00:15:03}

**Jan Barend den ouden:** That's that's one thing for sure.

**Eugene Cilliers:** Yeah. And

**Jan Barend den ouden:** Or maybe even like starting off with the almost perfect homepage. So you can give that as an example for yeah I think because

**Eugene Cilliers:** but but something like a label needs to be a separate component. Um basically and if

**Jan Barend den ouden:** yeah just like every tech that we have that there was like a new new div structure with with the styling all over again.

**Eugene Cilliers:** Oh yes.

**Jan Barend den ouden:** It it basically copied the styling from the tech component just to add it on a new div. That's a bunch of instances where uh same

**Eugene Cilliers:** Yeah. Yeah. I think um the

**Jan Barend den ouden:** goes for button offers there. There were on like every page there were different button offers. There was also

**Eugene Cilliers:** m I also saw like in popups uh it's not the same button or

**Jan Barend den ouden:** and I do think a lot comes from also the the the the wireframing.

### **00:16:08** {#00:16:08}

**Jan Barend den ouden:** So that when you say copy this or for example make this page with like the Figma node added to it um there were a bunch of that it actually replaced the content that was inside the wireframing was replaced with a new styling. So that's correct but it's like it added new stuff that was not in the final design just because it was in the wireframing.

**Eugene Cilliers:** Yes, exactly. Yeah. And um the um if you were to ask your agent about frictions on a chat, will it be 100% be able to to put that breakdown um on a document that you show frustration?

**Jan Barend den ouden:** I think so. Yeah,

**Eugene Cilliers:** Okay,

**Jan Barend den ouden:** I haven't tried it yet,

**Eugene Cilliers:** that's awesome.

**Jan Barend den ouden:** but I think it can get some like markdown file for it.

**Eugene Cilliers:** Okay, cool.

**Jan Barend den ouden:** Yeah.

**Eugene Cilliers:** Yes. Yeah, cuz what I'm going to do,

**Jan Barend den ouden:** Yeah.

**Eugene Cilliers:** um, I'm going to basically go to all of my chats and I'm going to say any frictions you've been experiencing, um, add to this dock.

### **00:17:14** {#00:17:14}

**Eugene Cilliers:** Uh, I'll start with one agent and, um, and then I'm going to just ask all of those agents to first check that doc and check the full chat we had if there's anything that can be added to this doc. And then eventually it's going to be a huge stock with issues that's been experienced and that would probably be a Eugene postmortem or whatever post project. And then if each of us then we'll have three three of those and then we collect it in one and then we write a skill based on that and we add that skill to um to the boiler plate and then also

**Jan Barend den ouden:** I think it's Yeah, I think it's a smart choice. Yeah, because like uh it's it's not that it fix like all of this these stuff that I for instance mentioned. It's not like it's going to fix it through all the pages or at least you feel like it's fixed through all the pages but then just to find out it did not actually.

**Eugene Cilliers:** Exactly.

**Jan Barend den ouden:** So you have to be

### **00:18:14** {#00:18:14}

**Eugene Cilliers:** And I understand that that is a s\*\*\*\*\* feeling, Peter, because that's the way you would have done it if there's like a let's say that top little label with the rainbow colors right around that. I know that you would you would make sure that's one f\*\*\*\*\*\* component. And if if that needs to change to a pink border, you can do it in one place. You know it. You know the file and so on. And the important thing is is that agents needs to work like we need to like we would have done it. And that's where it becomes valuable. Not saying f\*\*\*, I'm going to just let AI build it and accept if AI makes b\*\*\*\*\*\*\*, you know. Um, and it might even be worthwhile with that for an agent to to check out some other projects like body clinic and so on of how it needs to be done and just keeping that in mind.

**Jan Barend den ouden:** Yeah,

**Eugene Cilliers:** Um,

**Jan Barend den ouden:** I also think that that I don't know if like the one page is already final and you start off with like a final page creating every other page that the output is way better than when you for instance like create every page and then start to connect the dots together because like a bunch of components

### **00:19:27**

**Eugene Cilliers:** Yeah. Yeah.

**Jan Barend den ouden:** from the homepage are on other pages but it did not copy any of the same styling for instance.

**Eugene Cilliers:** H Yeah. Yeah. Yeah.

**Jan Barend den ouden:** So if you can like say off just just I don't know look at the structure how it's built on the homepage and then just continue use the same components create extra variance and that's that stuff but

**Eugene Cilliers:** Uh I think also what what's might have also help I I think we can definitely add some some uh documentation for that but prior proper planning in the beginning that an agent checks the full figma and not and you and you know we spend two or three days planning this thing out having a scope for everything. This connects with this, that button, that button, that all of those are in the same family. This block reusable from this one. It needs to be more or less the same component, you know.

**Jan Barend den ouden:** Yeah,

**Eugene Cilliers:** Um I think

**Jan Barend den ouden:** because you get way too much at like the end state when everything is built, you you simply don't have the time or don't want to check every single page if it's correctly edited.

### **00:20:43**

**Jan Barend den ouden:** So you think, okay, just change this everywhere, make it like this, and think, ah, okay, it's nice. But you're never really checking the output.

**Eugene Cilliers:** Exactly. Yes. Exactly.

**Jan Barend den ouden:** That's that's something I noticed,

**Eugene Cilliers:** Yeah.

**Jan Barend den ouden:** but

**Eugene Cilliers:** Yeah. I I I think Um uh for for me what I would like to learn from this is to to get a bit more into uh to I I don't want AI to be completely in control, you know, and if if it's being if you leave it for too long and AI builds pages and things are crazy, it's kind it's it's taking complete control over the project. Whereas if the starting site was well thought out and you can very early spot no bro this needs to be a component add a rule or whatever then um at least from there you can because you you put an eye on things you can prevent s\*\*\* from happening eventually and I've had this before um with another project that but it it wasn't horrible.

### **00:21:54** {#00:21:54}

**Eugene Cilliers:** I think what helped a lot is the the the commits and pushes and so on. AI really helps with that. The sending stuff and and so on.

**Jan Barend den ouden:** Thank you.

**Eugene Cilliers:** That helps a lot. But if if we I think the best that we can take out of this is if we make sure that none of this happens again because then the next friction might be something else and we improve some sort of a a boilerplate. You know, we improve that boiler plate.

**Jan Barend den ouden:** Yeah,

**Eugene Cilliers:** Yeah.

**Jan Barend den ouden:** I think it's it's a smart choice to start off and and plan a bit more. let it think about its own structure and then start building instead of like just posting the the the note and build this page build this page and then when you have to check like everything at the end it just gets way too much you lose the the focus points and I think it's just like the basic rules for instance like the the the animation timing the easing that's used like every component has another timing another easing that's yeah that's

### **00:23:00** {#00:23:00}

**Eugene Cilliers:** I exactly

**Jan Barend den ouden:** just it's it's something small but it like Yeah, it it can really

**Eugene Cilliers:** now I I get exactly what you're saying and and AI is horrible with eases. Always always horrible.

**Jan Barend den ouden:** Yeah, but if you like start off with one even if if it's like a default easing for in and out and some smoothing easing and just make sure it uses the same easing and duration for the uh same outcomes.

**Eugene Cilliers:** Exactly. Yeah.

**Jan Barend den ouden:** I think it will be much cleaner and less in

**Eugene Cilliers:** Yes. Yes. Ex.

**Jan Barend den ouden:** check.

**Eugene Cilliers:** Exactly. Like like we we do in Tailwind, you you add one and you call it that and you just reuse that one everywhere.

**Jan Barend den ouden:** For instance, we had some um shing components.

**Eugene Cilliers:** H.

**Jan Barend den ouden:** Those always use like a duration of 200 with like a default easing that's already in CSS. But if you build another component,

### **00:23:54**

**Eugene Cilliers:** Yes.

**Jan Barend den ouden:** it starts to look at those easings because it's the most used. throughout the whole project.

**Eugene Cilliers:** Ah yes yeah yeah yeah

**Jan Barend den ouden:** So then you end up with like a bunch of shetty and very short time outs in the

**Eugene Cilliers:** exactly.

**Jan Barend den ouden:** relationship.

**Eugene Cilliers:** So if you think about it if if if we decided if we started off polishing a button and we see we like this ease and that's established. If we added a rule to the project that once you add any new component, you need to make sure this is uh uh you look at the motion of it. Um or the the

**Jan Barend den ouden:** Yeah. Is that like some motion markdown skill with only like default

**Eugene Cilliers:** exactly.

**Jan Barend den ouden:** ease in default ease out or like a smooth one that's used for button has an ease in

**Eugene Cilliers:** Yeah. Yes.

**Jan Barend den ouden:** and out or something then you already know.

**Eugene Cilliers:** Yes. Exactly.

### **00:24:44**

**Eugene Cilliers:** I'm just going to Sorry. I'm just going to open for somebody quick. Uh, give me one sec.

**Jan Barend den ouden:** Oh yeah.

**Eugene Cilliers:** Go.

**Jan Barend den ouden:** New York. overall item.

**Eugene Cilliers:** And uh Jibi, what frustrations did you pick up?

**Jan Barend den ouden:** Um, let me think. I think um well well I think we we build a lot in a short period of time and because of that it's um yeah the the ending phase could have been smoother I think but that's also the the the way it's always going to go I think if you're going to build a lot in a short period of time.

**Eugene Cilliers:** Yeah,

**Jan Barend den ouden:** Yeah. Yeah.

**Eugene Cilliers:** but I do think it can it we can definitely prevent some stuff and

**Jan Barend den ouden:** Yay\!

**Eugene Cilliers:** make it a lot smoother. And uh what I think really helped is also the client changes. Can you imagine what this would have been without AI?

### **00:26:45** {#00:26:45}

**Eugene Cilliers:** Um you must see how horrible that issue tracker of theirs actually looks like. It's horrible to go in there.

**Jan Barend den ouden:** Yeah.

**Eugene Cilliers:** And I I think that worked very well to push days to Monday and every 10 minutes it's just sort of a A II that syncs up to I think that helped a lot.

**Jan Barend den ouden:** Yeah.

**Eugene Cilliers:** Um to me also I I've also always hated client changes. I hate that like to give that over to AI any time of the day. I'll do that, you know.

**Jan Barend den ouden:** Come back.

**Eugene Cilliers:** Um there's there's other stuff that sometimes I I do still want to handcode it myself, but when it comes to client changes anytime, I'll give that to to AI any day. So, and it would have probably, if you think about it, think how stressful this would have been, this ending um if we didn't have AI to do it and literally Yes,

**Jan Barend den ouden:** Body Clinic all over.

**Eugene Cilliers:** exactly. It it would have been so stressful to do these type of client changes and and we you like I I would have probably been irritated and said for a lot of things now we're going to have to do this in phase two where I just say do it but a lot of things um I'm I started to push back and say no this is phase two as an example I've actually already got um where if if someone goes into a page where it warns that someone is in

### **00:28:19**

**Eugene Cilliers:** the page and the page is locked that's actually already been built but there's so much things that that we've given them for free and that's why I decided now let's create a new list a phase two list because I think we as developers can very easily a lot easier easier now say yeah sure thing I'll do it because we don't put in uh the amount of time that we would have uh 10 months ago, you know. Yeah.

**Jan Barend den ouden:** Good luck with all those plugins you made for the deck. Do you think you could have figured it out like all of those plugins without AI for

**Eugene Cilliers:** No,

**Jan Barend den ouden:** the There's

**Eugene Cilliers:** not not as as as neatly. No. Uh

**Jan Barend den ouden:** just not that much documented about it and everything. You just have to find it.

**Eugene Cilliers:** exactly. And and remember AI can literally look at strappy sometimes it looks

**Jan Barend den ouden:** Yeah.

**Eugene Cilliers:** at strappy the the strappy files and figure it out.

### **00:29:20**

**Eugene Cilliers:** No developer ever does that, you know, go and look at the actual CMS uh and figure that s\*\*\* out. So um especially with that those reviews and and the roles and the language stuff, not a f\*\*\*\*\*\* chance I would have done that. It's a waste of time. Hey

**Jan Barend den ouden:** before I wouldn't even give it as an option. I think it's possible edit rules nothing

**Eugene Cilliers:** Yes, exactly.

**Jan Barend den ouden:** more.

**Eugene Cilliers:** Yes, exactly. This is what trappy gives you.

**Jan Barend den ouden:** They're all surrounded.

**Eugene Cilliers:** Full stop. Yes, exactly. Exactly. Yes. But I think if if we can bring this in to other projects and like as a boilerplate that it's super f\*\*\*\*\*\* clean and super clean documentation, how AI needs to communicate to JB, how AI needs to communicate to Dick, how AI needs to communicate to you or me. If all those rules are already baked into it, it's awesome because e even now a a lot of times I starts to communicate weirdly.

### **00:30:31** {#00:30:31}

**Eugene Cilliers:** I've got like a comm's file. Um that's that's that I use for all my projects of how AI needs to communicate with me. Don't bloat s\*\*\*. Don't go on too much about stuff, you know. Um but sometimes it gets lost on that. But I think it would be worth it to to add um coms also to to the to the boiler plate for for each of us whatever. So it's always it can change and you can update the repo you know the the um uh the mono repo the the boiler plate you can always then update that constantly about how you want communication personal preferences and things like that. Um but yeah,

**Jan Barend den ouden:** Second.

**Eugene Cilliers:** I I I think we we need to pay more attention also to the boiler plate, especially in terms of the of issues because um that's going to make it so much easier in the future. Um yeah, cuz to me um like AI can be horrible, but it can be all right if if you guide it correctly, if you set it up the same as um I can be horrible or or not, you know, depending on how I coded my things or whatever.

### **00:32:05** {#00:32:05}

**Eugene Cilliers:** Um I think it's very much the same. or let's say um someone trained me a certain way to do things which is completely wrong. I'm going to keep doing it that way.

**Jan Barend den ouden:** What?

**Eugene Cilliers:** Same with AI. If you tell AI,

**Jan Barend den ouden:** Got

**Eugene Cilliers:** listen, make everything inline styling. We're not going to use style wind. You're going to add style equals. We're going to add it. AI is going to do that. He's 100% going to do that for you, you know. So yeah, I think a lot goes into the expectation of what AI needs to do. Um, uh, yeah.

**Jan Barend den ouden:** it. I agree. Yeah, I'm I'm really curious to see like the difference between the output if we like add all our pain points to the same markdown file for for instance.

**Eugene Cilliers:** Yes.

**Jan Barend den ouden:** Yeah, kind of want to see the output. with or and without.

### **00:33:03**

**Eugene Cilliers:** Yes,

**Jan Barend den ouden:** Let's see.

**Eugene Cilliers:** I think that's going to be super interesting. Um, I think what I'm going to do, uh, the best would be I'm going to, um, probably take this transcript of this meeting and I, I'm going to chat with one of my AIS and then, um, I'm going to add a prompt and you'll I'm going to go that one is probably going to start off by the oldest conversation I had once the project start and I'm going to add something and then uh, Each new chat the the previous agent will give a new prompt new prompt until every everything has highlighted Eugene Eugene's issues and and then I'll also send that prompt to um to you and and JB.

**Jan Barend den ouden:** Okay,

**Eugene Cilliers:** Um then we just get all of the s\*\*\*

**Jan Barend den ouden:** cool.

**Eugene Cilliers:** together. Um and I Yeah, the I just think it's going to help us so much with uh ne next projects. Yeah.

**Jan Barend den ouden:** Yeah, definitely.

**Eugene Cilliers:** And I must say um for a a first project like this where all three of us worked on it, I think it went pretty well.

### **00:34:21** {#00:34:21}

**Eugene Cilliers:** the um I I think it's it could have been gone way worse like hectic merge conflicts that that you had to put your own eyes on and things like that. All of that s\*\*\* at least AI uh sorted those out which is actually a a very big plus point and um I could track stuff like where I was I would be so frustrated I would say how the f\*\*\* did this happen? Why did this happen? then I could could check oh uh 7 November um that time this commit that's the commit message that's the that that decision was made and and not a chance we have ever done proper commit messages like that where you can pinpoint exactly when something was changed you know so that also helps a shitload the commit messages that's like I'm ever writing my uncommit messages ever again. Yeah.

**Jan Barend den ouden:** You need

**Eugene Cilliers:** Um Yeah. And yeah, the foundation checks was also a big friction point that I didn't like. Um I I we need to definitely recheck that.

### **00:35:39** {#00:35:39}

**Eugene Cilliers:** Um yeah,

**Jan Barend den ouden:** to with the foundation. Your meaning

**Eugene Cilliers:** the there's there's checks in GitHub itself that that checks if everything is fine. Yeah. Um, but we've got a specific amount of free minutes and that's like first two days it's gone.

**Jan Barend den ouden:** Wow.

**Eugene Cilliers:** Yes. Yeah.

**Jan Barend den ouden:** I only once or twice the way it was green.

**Eugene Cilliers:** It's a Yeah. And Yeah. Exactly. And then it's very annoying because you get emails all the time and you see all these errors

**Jan Barend den ouden:** Yeah,

**Eugene Cilliers:** and um I just need

**Jan Barend den ouden:** that's one thing I want to change also like all the emails I get for the commits and deploys and yeah I think in one day I've get I've got like 200

**Eugene Cilliers:** Yes.

**Jan Barend den ouden:** mills only of two work

**Eugene Cilliers:** Yes. Ex. Exactly. Yeah. No, it's inside. Yeah.

**Jan Barend den ouden:** but we can also use it to our advantage like the the foundation checks we can make it so the rules that you've told frustration.

### **00:36:41**

**Jan Barend den ouden:** Uh, okay. Maybe we can make like a a check that it's uses reuses current components or something. But like do you know what I mean?

**Eugene Cilliers:** As an extra check. Yes, exactly.

**Jan Barend den ouden:** Extra check if you want to merge codes. So it it uses uh the rules that you've implemented before.

**Eugene Cilliers:** Yes.

**Jan Barend den ouden:** Don't you you kind of fix this by adding the skill already in the project, right?

**Eugene Cilliers:** Yes.

**Jan Barend den ouden:** I think that that's this way.

**Eugene Cilliers:** But

**Jan Barend den ouden:** You don't even have to check on I think that will fix most things. Yeah,

**Eugene Cilliers:** yeah,

**Jan Barend den ouden:** but maybe it's nice.

**Eugene Cilliers:** I I think so. But it's it it might be nice to have some uh like like the foundational check has got like an overview of everything and all always looking at that and I'm not sure if there maybe there's also AI already integrated nicely into GitHub that an AI agent uh has a high level of that within GitHub.

### **00:37:39** {#00:37:39}

**Eugene Cilliers:** I think that's might also be something to to look at. Um but I really think in in four five months time we could have like perfect projects if we steer it that way and if we keep updating the boiler plate. I believe that the markdown and components and the uh um what do you call it JB the atomic design uh you know all of that could be 100% as as long as we've got it as we improve it um and I honestly think we can improve it by 80% if we get all of this info all of the friction points in I think we can improve the system already by

**Jan Barend den ouden:** Yeah.

**Eugene Cilliers:** 80% Saint Yeah.

**Jan Barend den ouden:** Yeah, definitely.

**Eugene Cilliers:** Yeah. Are you guys going to play some uh uh GT? What's a GTI this weekend?

**Jan Barend den ouden:** GTS f\*\*\* over you.

**Eugene Cilliers:** I I I've checked a few I've checked a few YouTube shorts and so on and now it keeps on popping up and it's so interesting. It's It's insane.

### **00:38:54**

**Eugene Cilliers:** It is insane.

**Jan Barend den ouden:** The whole clip farming is is is a hybrid now. for making bad money over it.

**Eugene Cilliers:** Yes, this it's insane. And and the the graphics and sound, it's just it's it's insane. It's it's crazy.

**Jan Barend den ouden:** It's cool stuff. But you're not playing. I I kind of sense out of this.

**Eugene Cilliers:** No, no, no, no, no. I'm also I'm a bit scared of it because you know it's addictive and I don't Yeah. No.

**Jan Barend den ouden:** You're just waiting on the South African version.

**Eugene Cilliers:** Yes.

**Jan Barend den ouden:** South Africa.

**Eugene Cilliers:** Yeah. Yeah. You know what? Back in the day, we had Tony Orc skater and we played that through the night. Tony Or 2 with the cigarette types. I don't know if you've ever seen that one,

**Jan Barend den ouden:** I play every single one.

**Eugene Cilliers:** but I I really Oh,

**Jan Barend den ouden:** One, two, three, four.

### **00:39:52**

**Jan Barend den ouden:** wastelands and all of those.

**Eugene Cilliers:** yes, exactly. Two. Number two was amazing. And we played that thing through the night. It was insane. Yeah. So, and I was a bit addicted to that game.

**Jan Barend den ouden:** This is even more addictive.

**Eugene Cilliers:** Yes, exactly. That's exactly why I'm staying away. I'll check the the YouTube videos and that's how far I go. Yeah, that's true.

**Jan Barend den ouden:** Yeah, actually my my favorite game is Red Redemption 2\.

**Eugene Cilliers:** Yeah. Oh, yes.

**Jan Barend den ouden:** So that's the that's the latest implementation of uh before GTA 6\. And when I knew about DJ6, I already knew like this the next big thing because ODM 2 was already very complete and and way um way ahead of his time. So yeah.

**Eugene Cilliers:** Do do you also have GTI JB?

**Jan Barend den ouden:** No, I actually did mainly with Red D. So I did main that series of workstar

**Eugene Cilliers:** Okay. Wait, but I've I've have Have Have you played uh GTI yet?

### **00:41:01**

**Jan Barend den ouden:** GTA 6\. No, I'm going to wait for the PC version.

**Eugene Cilliers:** Oh, okay.

**Jan Barend den ouden:** So,

**Eugene Cilliers:** Okay.

**Jan Barend den ouden:** I'm a PC gamer mainly. So,

**Eugene Cilliers:** Okay.

**Jan Barend den ouden:** that's that's my take a long

**Eugene Cilliers:** How long is it going to take for PC to to 16

**Jan Barend den ouden:** time. I think things take a year.

**Eugene Cilliers:** years?

**Jan Barend den ouden:** A year.

**Eugene Cilliers:** 16 years.

**Jan Barend den ouden:** A year.

**Eugene Cilliers:** I'll be

**Jan Barend den ouden:** I saw a post that someone already corrected corrected for the PC with like reverse engineered it to be.

**Eugene Cilliers:** I really

**Jan Barend den ouden:** Yeah. Yeah. But it's all done with AI of course.

**Eugene Cilliers:** That's crazy.

**Jan Barend den ouden:** But they need our boiler plate. Someone ported it over.

**Eugene Cilliers:** That's crazy. And you dick, do you do you play games?

**Jan Barend den ouden:** Yeah.

**Eugene Cilliers:** Huh?

### **00:41:48** {#00:41:48}

**Jan Barend den ouden:** No, no, I'm not such a gamer. That's Yeah,

**Eugene Cilliers:** Okay.

**Jan Barend den ouden:** it's not totally my interest.

**Eugene Cilliers:** Yeah. I'm very I think games are like heroin. Once you're in, you can't get out.

**Jan Barend den ouden:** No, exactly.

**Eugene Cilliers:** Um Ji, how was your meeting with Adnan earlier today?

**Jan Barend den ouden:** Oh yeah, it was good. Um I did it together with Peter and there was some um yesterday we had like some

**Eugene Cilliers:** Okay.

**Jan Barend den ouden:** misunderstanding about some uh QA design and and the the blocks were created. So we had a meeting and basically it was just bit oversaturated by uh by his side like he was he was pretty he was actually very

**Eugene Cilliers:** Okay.

**Jan Barend den ouden:** um positive about the whole thing. Yeah, it's just uh the the mainly the front end is is is already in his eyes is already um built for launch and the some some things in the CMS are are are are more like the focus point.

### **00:43:03** {#00:43:03}

**Jan Barend den ouden:** So that was mainly the conclusion.

**Eugene Cilliers:** Okay,

**Jan Barend den ouden:** Yeah.

**Eugene Cilliers:** now that's awesome.

**Jan Barend den ouden:** Yeah. Yeah.

**Eugene Cilliers:** Cool stuff.

**Jan Barend den ouden:** It was pretty chill. He was pretty chill.

**Eugene Cilliers:** Okay, now that's cool.

**Jan Barend den ouden:** He basically he gave some examples and then he was like but okay I'm very happy about this project and so

**Eugene Cilliers:** Okay. No, that's good to hear.

**Jan Barend den ouden:** nothing was critical.

**Eugene Cilliers:** Okay. Nice.

**Jan Barend den ouden:** That's what I said.

**Eugene Cilliers:** That's very cool. Anyway, but um yeah, let's get all that s\*\*\* together and then we update that boiler plate. I'm going to get that. That's my goal going to be next week. I'm going to make sure that boiler plate gets updated. Strappy by default would have that nice lefthand columns. Um I want to maybe change a few things so that we can easily change the icons and stuff of that left hand panel and things like that.

### **00:44:04** {#00:44:04}

**Eugene Cilliers:** Um

**Jan Barend den ouden:** Some uh section images might need rerendering too.

**Eugene Cilliers:** yes. Yes, exactly. Yeah. um cuz that that now is more hot hard guided but I think we've got a nice foundation um to

**Jan Barend den ouden:** Yeah. Yeah, we've updated a bunch. So, I think it can show a new image.

**Eugene Cilliers:** yeah

**Jan Barend den ouden:** So, for sure that it's the latest version.

**Eugene Cilliers:** but I want to make sure that those images can be uploaded in settings in the back end uh on the components itself uh you can just select an image and it will automatically display there. Um, and a a few design things. We we can maybe make those blocks a little bit bigger. Maybe something like that to to see it more clearly.

**Jan Barend den ouden:** 6\.

**Eugene Cilliers:** But yeah, that's also something that freaked me out because because then I'm so tired and I need to show them uh cool update this and then I don't f\*\*\*\*\*\* know what block what what was this cuz cuz AI named these blocks.

### **00:45:11**

**Eugene Cilliers:** I I would have named something left image right text and AI names it something completely different. So then I was like s\*\*\* I need a visual cue you know I need to visually see the section so that I immediately can see where to grab it. Um, I'm sure you've had the same in the past, Peter. It's It's hard to find blocks if you don't have the picture. Um,

**Jan Barend den ouden:** Yeah,

**Eugene Cilliers:** so yeah.

**Jan Barend den ouden:** I use the text mainly to to indicate where the blocks were like the so

**Eugene Cilliers:** Yes.

**Jan Barend den ouden:** it's it just goes through the database where where specifically the text has been used in blocks. So in that way yeah but I could never name a component if if like use the same

**Eugene Cilliers:** Yes. Yeah. Yeah.

**Jan Barend den ouden:** component I didn't know the name of the component but no I

**Eugene Cilliers:** Peter, that's that um uh the the thing that you're wearing is it what real? But it's it's like Okay,

### **00:46:13**

**Jan Barend den ouden:** skateboard boards.

**Eugene Cilliers:** that's cool.

**Jan Barend den ouden:** Real skateboards, man.

**Eugene Cilliers:** I remember that. here.

**Jan Barend den ouden:** You know, real, right?

**Eugene Cilliers:** I I think it might be

**Jan Barend den ouden:** You know, real, right?

**Eugene Cilliers:** after my time. Um,

**Jan Barend den ouden:** I don't think so. It's quite uh No, it's it's very common actually. You know, like Ishot is where he's on real. No.

**Eugene Cilliers:** nope.

**Jan Barend den ouden:** Built in San Francisco since 1991\.

**Eugene Cilliers:** 1991\. Then I I'm missing something.

**Jan Barend den ouden:** It is your time.

**Eugene Cilliers:** It is

**Jan Barend den ouden:** No real SM6 scanners on it, man.

**Eugene Cilliers:** Okay, I'll check it out. How's your ankle, by the way? Is 100%. Oh,

**Jan Barend den ouden:** We all good.

**Eugene Cilliers:** is it? Okay,

**Jan Barend den ouden:** We good.

**Eugene Cilliers:** nice. It's awesome, man.

**Jan Barend den ouden:** I think uh past six months already

**Eugene Cilliers:** Okay, cool.

**Jan Barend den ouden:** quick get destroyed even quicker

**Eugene Cilliers:** Yeah, you must be careful because scar tissue and the ankle ankles is Yeah,

**Jan Barend den ouden:** pockets.

**Eugene Cilliers:** exactly. Yeah. Yeah. Yeah. Cool. Guys, I'm going to go and make some burgers now and chill a bit. I have a few beers. It's been a tough week. Yeah.

**Jan Barend den ouden:** Brian beer.

**Eugene Cilliers:** Where's your beers? You're not drinking today.

**Jan Barend den ouden:** Oh s\*\*\*. Yours is gold too. Nice.

**Eugene Cilliers:** It's compulsory.

**Jan Barend den ouden:** We can't drink in the working time.

**Eugene Cilliers:** I It's Friday, man. Cool stuff, man. We'll chat in the week. Have a nice weekend, guys. You, too, man. Cheers. Bye.

**Jan Barend den ouden:** Cheers.

### **Transcription ended after 00:48:41**

*This editable transcript was computer generated and might contain errors. People can also change the text after it was created.*