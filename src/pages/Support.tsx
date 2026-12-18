import LegalPage from '../components/LegalPage'

export default function Support() {
  return (
    <LegalPage title="Support">
      <section>
        <h2>Get help</h2>
        <p>
          Loki-Daty is available on Android. If you need help with the app, email{' '}
          <a href="mailto:support@aungaung.org">support@aungaung.org</a>.
        </p>
        <p>
          You can include screenshots and relevant device details, but remove
          private names, photos, and notes first. Do not attach a full backup or
          a Time Capsule letter unless you intend to share its contents.
        </p>
      </section>

      <section>
        <h2>Quick troubleshooting</h2>
        <ul>
          <li>
            Confirm notifications are enabled for Loki-Daty in Android system settings.
          </li>
          <li>
            Check that battery optimization or similar system restrictions are not
            delaying or blocking reminders.
          </li>
          <li>Make sure the event date, time, and reminder settings look correct.</li>
          <li>
            If something looks wrong after an update, try force-stopping and
            reopening the app. Do not clear storage or uninstall it as a first step:
            both can erase the events, reminders, and Time Capsules stored in the app.
          </li>
        </ul>
      </section>

      <section>
        <h2>Before reinstalling or switching phones</h2>
        <ol>
          <li>In Loki-Daty Settings, export a ZIP backup and save it outside the app.</li>
          <li>Confirm the file is accessible before uninstalling the app or clearing its storage.</li>
          <li>On the new installation, open Settings and import the backup. Review the replacement prompt before confirming.</li>
        </ol>
        <p>If you cannot export a backup, contact support before uninstalling or clearing storage.</p>
      </section>

      <section>
        <h2>Cards and website demos</h2>
        <p>
          In the Android app, look for saved cards under Gallery &gt; Albums &gt;
          Loki-Daty. On the website, use Download PNG and check your browser's
          downloads. Reloading the website clears any unfinished cards or letters.
        </p>
      </section>

      <section>
        <h2>What to include in your email</h2>
        <ul>
          <li>A short description of the problem</li>
          <li>Your Android version and device model, if known</li>
          <li>Steps to reproduce the issue</li>
          <li>Screenshots or log details when useful</li>
        </ul>
      </section>

      <section>
        <h2>Developer</h2>
        <p>
          Loki-Daty is developed by Aung Aung - Ace. Website:{' '}
          <a href="https://lokidaty.aungaung.org">https://lokidaty.aungaung.org</a>
        </p>
      </section>
    </LegalPage>
  )
}
