---
last_updated: 2026-12-06
title: Backend developer onboarding
sidebar_label: Backend developer onboarding
description: A technical writing sample that guides new PHP developers through local environment setup.
slug: /Portfolio/Onboarding guide for backend developers
pagination_prev: null
pagination_next: null
---

import SampleMetadata from '@site/src/components/SampleMetadata';

I wrote this guide with senior PHP developers to help new team members get from repository access to a running application. Putting the access requirements first gives readers time to request what they need. The setup examples use placeholders for environment-specific values.

<SampleMetadata items={{Audience: 'New backend developers', 'Content type': 'Onboarding guide', Technologies: 'PHP, Docker, Azure DevOps', Skills: 'SME collaboration, procedural writing'}} />

[Read the onboarding case study](onboarding-case-study.md) · [Related CV role](/cv#think-big-development)

## Tools and files required

- **PhpStorm** and **Docker** installed on your workstation.
- Local clones of the **Grain** and **Editor** repositories from Azure DevOps. Contact DevOps if you need access.
- Approved local or test configuration values from your team for the placeholders below.

## Configuring necessary files

### Configuring .env file

1. Open the Grain project in PhpStorm.
2. Create a file named `.env.local` in the project.
3. Copy this template into the file and replace each angle-bracketed placeholder with the approved local value.

```dotenv
EDITOR_URL=<LOCAL_EDITOR_URL>
REDIS_URL=<LOCAL_REDIS_URL>
REDIS_URL_APP=<LOCAL_APP_REDIS_URL>
DATABASE_URL=<LOCAL_DATABASE_DSN>
DATABASE_URL_READ=<LOCAL_DATABASE_READ_DSN>
API_ADMIN_EMAIL=<LOCAL_ADMIN_EMAIL>
API_ADMIN_PASSWORD=<LOCAL_ADMIN_PASSWORD>
API_ADMIN_KEY=<LOCAL_ADMIN_API_KEY>
API_ADMIN_SECRET=<LOCAL_ADMIN_API_SECRET>
MESSENGER_TRANSPORT_DSN=<LOCAL_MESSENGER_DSN>
Jabberwocky_TITLE_ID=<TEST_JABBERWOCKY_TITLE_ID>
Jabberwocky_SECRET_KEY=<TEST_JABBERWOCKY_SECRET_KEY>
Jabberwocky_URL_PROTOCOL=<TEST_JABBERWOCKY_PROTOCOL>
Jabberwocky_DOMAIN=<TEST_JABBERWOCKY_DOMAIN>
TWITCH_CLIENT_ID=<TEST_TWITCH_CLIENT_ID>
TWITCH_CLIENT_SECRET=<TEST_TWITCH_CLIENT_SECRET>
TWITCH_UNIQUE_ID=<TEST_TWITCH_UNIQUE_ID>
```

Repeat the process for `.env.test.local` with the approved test configuration. Keep both files outside version control.

### Configuring phpunit.xml file

1. In the Grain project, copy `phpunit.xml.dist` to `phpunit.xml`.
2. Add the following entries inside the `<php>` element. Replace the placeholder names with your test database connection strings.

```xml
<env name="XDEBUG_MODE" value="coverage" />
<ini name="memory_limit" value="-1" />
<server name="DATABASE_URL" value="YOUR_TEST_DATABASE_DSN" force="true" />
<server name="DATABASE_URL_READ" value="YOUR_TEST_DATABASE_READ_DSN" force="true" />
```

### Configuring docker-compose.yml file

In the Grain project, copy `docker-compose.yml.dist` to `docker-compose.yml`.

### Updating the localhost file

1. In Terminal, run `sudo nano /etc/hosts` and enter your device password when prompted.
2. Add the following entry. Replace `<LOCAL_APP_HOSTNAME>` with the hostname configured for your local application.

   ```text
   127.0.0.1 <LOCAL_APP_HOSTNAME>
   ```

3. Press **Ctrl+O** to save the file, then press **Ctrl+X** to exit.

### Building the app in Docker

From the Grain project directory, run the following command.

```bash
docker-compose up
```

When the containers start, open the configured local hostname in your browser. Initialize the database and populate it with test data.
