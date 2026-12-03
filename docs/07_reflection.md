# Reflection (400-600 words)

## From first prompt to launch

In this project I built a personal website in Kazakh, Russian and English and published it at https://yenlik-yerkin.freedev.app. It is a static site made with HTML, CSS and plain JavaScript and hosted for free on InfinityFree. I did not start with code. I followed the full software engineering process: first requirements (16 functional and 9 non-functional requirements with acceptance criteria), then content and privacy rules, then design with a sitemap, wireframes and UML diagrams, and only after that implementation, translations, testing, code review and deployment. Every step was done together with an AI coding assistant, Claude Code.

The most useful thing the AI did for me was the practical work. It fully made my website from my requirements and design, it checked the site for errors, and it made the Git commits with clear messages.

The place where I disagreed with the AI was the design. When I asked for a more colourful look, the assistant made a pastel version with flowers. I did not like it, so I asked to return to the previous version. Then I gave it my own photo and an example of the style I wanted, and the second redesign matched what I had in mind. In the code review I also had to decide on each finding. I accepted three suggestions, accepted one with a correction (cache versions only for CSS and language files) and rejected one, because changing the statistics markup would make the HTML semantics worse while the accessibility rule was already met.

## What I verified

The testing part showed this best. Twenty-two test cases, automated checks and a security review found eleven defects. For example, a Kazakh word in the headline was split into two lines on small screens, the server did not send an HSTS header, and my personal email address was stored in the first public commits. Each defect was fixed, retested and written down in the test report. I also ran manual checks myself (Lighthouse, the W3C validator, WAVE, the form on my phone) and a user test with a friend, who completed all four tasks without help.

Nothing in the project was really hard for me, but I learned several things about software engineering. Requirements and acceptance criteria made it easy to check whether the result was correct, because each test could point to a requirement. Testing on the live site found problems that did not exist on my computer, for example the hosting's browser check that blocked online validators and added its own cookie. I also saw that deployment needs its own checking: once an upload archive did not contain all the script files, and the menu and the form stopped working until we noticed it and uploaded them again. Finally, I learned that privacy matters even in commit metadata, not only in the visible content.

## Remaining limitations

Some limitations remain. The free hosting adds its own browser check and a technical cookie, which lowers one Lighthouse score and blocks some online checkers. The contact form only works if the visitor has an email app, and I did not test the site in Firefox or with a real screen reader.

## Next improvement

Next time I will write better prompts about my wishes and needs, so that the AI can understand me the way I want from the first attempt. In this project the design had to be redone because my first request did not explain clearly what I expected. If I describe the style, the colours and an example at the beginning, the assistant can produce the right result faster.

(Word count: 587)
