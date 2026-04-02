# Automated release notes - eliminating manual process from delivering product updates 

Ask any technical writer and they will tell you that writing release notes is one of the biggest struggles in their work life. Every company takes a different approach - from a bullet style one-sentence updates, to the entire booklet of all product updates that happened between two major releases. Personally, I never enjoyed writing them, as the business side of the team always wants to emphasize the "cutting-edgeness" and "state of the artness" of the new functionality, which quickly turns into a marketing copy.

In my current role, I am blessed with being excluded from writing release notes. It is the product owners' tasks to write them. We use MadCap Flare for writing all our content, a software for which one year subscription fee causes a headache for all managers who have to approve its purchase order, so not everyone has access to it. Before my update the POs wrote their updates in a Word file and we imported it to Flare through its built-in import function. However, in a biweekly release cycle this proved to be too error prone, as POs had to use SVN, and it caused many conflicts within the file and numerous broken builds on Jenkins. 

As many organizations in the IT industry, mine wasn't imune to the AI wave. I started using GitHub Copilot daily and it became my go-to tool for many tasks. I got the idea to make the release notes writing process easier for everyone so I employed Copilot in VScode to help me implement the following idea:

> A script that will download the release notes text from the Confluence page, convert the text into snippet, apply the necessary syntax and format, and add it to the release notes topic in Flare thus eliminating technical writer from this process (mostly).*

## Approach

To give more context: For biweekly SaaS release, we publish release notes for 6 different products. So I created 6 parent pages in Confluence, and also a set of rules for Product Owners that will prevent errors in our pipeline (Use h4 for Enhancements, Known and Addressed issues, use bold for UI labels..., use template for when there are no updates...).

### The Confluence part

Each Confluence page has a tag which is required for the script, to create a matching folder within the Flare project, as well as give proper name to the snippet. From the Confluence page you need to copy the *PageID* which you can find in the URL when you open *Page Information*. You also need to create your PAT for Confluence so that you can create API requests.

### Under the hood

On the Python script side I used... To be honest, I'm not entirely sure. The initial version of the script has been completely written by an AI agent, in my case Claude Sonnet 4.5. With my current Python knowledge I relied mostly on Claude to help me write the script, while I provided scaffolding, instructions, review and slight adjustments to the script and configuration file. The flow of the script is something like this 

The libraries used are all standard Python libraries with the exception of  `requests`  (used for the necessary API call) and `python-dotenv` which is used for calling your `.env` file containing your personal access token.

## Further improvements

After the initial script was implemented, the technical writer still had to prepare Flare projects before every release. These tasks included:

- Update the global variable for the release version
- move the previous release notes from the a release section to the Previous release section.

In a vibecoding session, I created a Powershell script that imports the script from the Global Flare project to each product. And for the second improvement, another Python script moves the snippet file from one H2 to another. This way, the technical writer only needs to update the version variable in the Global project. 

## In conclusion 

Not to toot my own horn, but this kind of approach to AI is what makes it a great tool for technical writers. You could've done all this without it.  But it would take way more time, unless you have some serious Python and scripting knowledge. Without that, you would need to bother your favourite developer colleague, and hope they are  not buried with their own tasks. GitHub Copilot makes all the difference, by providing you your own personal developer, who is never condescending or annoyed by your questions. 

