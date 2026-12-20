# Study Signal

An offline prototype for sorting multilingual class messages. It separates assignments, timetable changes, shared resources and requests for material. Uncertain exam questions and context-free replies go to Review. The digest keeps the original wording.

## Run
Download `index.html`, open it in your browser and choose **Load Darija example**. You can review or change any label before downloading a text digest. No account or external service is needed. All built-in examples are fictional.

## Verify
Save `test.cjs` alongside `index.html` and run `node test.cjs`. The harness covers 15 classification cases and basic review and export behavior. The classifier uses a small synthetic dataset and can miss dialect, negation and mixed-intent messages. Confirm exam information with official notices.
