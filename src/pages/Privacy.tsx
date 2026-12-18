import LegalPage from '../components/LegalPage'

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" effectiveDate="August 10, 2026">
      <section>
        <h2>Who we are</h2>
        <p>
          Loki-Daty is developed by Aung Aung - Ace. This Privacy Policy explains how
          Loki-Daty handles information when you use the Android app and related
          website at{' '}
          <a href="https://lokidaty.aungaung.org">https://lokidaty.aungaung.org</a>.
        </p>
        <p>
          Contact:{' '}
          <a href="mailto:support@aungaung.org">support@aungaung.org</a>
        </p>
      </section>

      <section>
        <h2>Local-first by design</h2>
        <p>
          Loki-Daty is a local-first reminder app. No account is required. There is no
          cloud sync. Event names, dates, notes, reminders, photos, and Time Capsule
          content are handled locally on your device.
        </p>
      </section>

      <section>
        <h2>Information we do not collect</h2>
        <p>Loki-Daty does not include ads, analytics, or tracking. We do not sell personal data.</p>
        <p>
          Your app data is not transmitted to Aung Aung - Ace unless you voluntarily
          email support and choose to include information in that message.
        </p>
      </section>

      <section>
        <h2>Data stored on your device</h2>
        <p>Depending on how you use the app, Loki-Daty may store locally:</p>
        <ul>
          <li>Event names, dates, and notes</li>
          <li>Reminder settings</li>
          <li>Profile images you select</li>
          <li>Time Capsule letters and any photo or existing audio file you attach</li>
          <li>Backup or export files you create</li>
        </ul>
        <p>
          You choose which photos and files to use. Card Studio can save a PNG to the
          Loki-Daty album in your Android Gallery or pass it to the app or person you
          choose in the Android share sheet. Copies saved to Gallery, sent elsewhere,
          or backed up by another app are managed outside Loki-Daty.
        </p>
        <p>
          ZIP backups may contain readable Time Capsule letters and their attachments.
          A Capsule's opening date is an in-app restriction, not encryption. Keep
          backups in a trusted location and share them only with people you trust.
        </p>
      </section>

      <section>
        <h2>Website demos and preferences</h2>
        <p>
          The website demos process selected photos, card text, and letters in your
          browser tab. The site does not upload them or store the drafts after a
          reload. A PNG you download remains on your device until you delete it.
          Your browser may remember your language and theme using local storage.
        </p>
        <p>
          The website loads fonts from Google Fonts. It does not send demo text,
          photos, or letters with those requests.
        </p>
      </section>

      <section>
        <h2>Permissions</h2>
        <p>
          Notification permission is used only to deliver local reminders on your
          device. Loki-Daty does not intentionally request camera, contacts, location,
          microphone, SMS, or broad modern media permissions.
        </p>
        <p>
          Android's system file picker limits the app to the files you select.
          Older Android versions may ask for storage access when you save a card to
          Gallery. Attaching an existing audio file does not record from the microphone.
        </p>
        <p>
          The app may rely on platform or Expo libraries required for normal app
          operation. Those libraries support core device features such as local storage
          and notifications; they are not used to advertise to you, track you, or sell
          your data.
        </p>
      </section>

      <section>
        <h2>Children&apos;s privacy</h2>
        <p>
          Loki-Daty is not directed at children under 13. Because the app stores data
          locally and does not collect personal information from users through the app,
          we do not knowingly collect personal information from children.
        </p>
      </section>

      <section>
        <h2>Changes to this policy</h2>
        <p>
          We may update this Privacy Policy from time to time. When we do, we will
          revise the effective date above and post the updated policy at this URL. We
          encourage you to review this page periodically.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          If you have questions about this Privacy Policy or Loki-Daty, email{' '}
          <a href="mailto:support@aungaung.org">support@aungaung.org</a>.
        </p>
      </section>
    </LegalPage>
  )
}
