import { ActivityType } from 'premid'

const presence = new Presence({
  clientId: '503557087041683458',
})

const browsingTimestamp = Math.floor(Date.now() / 1000)

enum ActivityAssets {
  Logo = 'https://post.lapius7.com/i/3fe7220a-dde2-4a04-a92b-8efaa625177c/GTd7X8BaQtBk5ucu.png',
}

function getPresenceData(): PresenceData {
  const root = document.documentElement
  const path = document.location.pathname
  const isPosting = root.dataset.lorefeltActivity
    ? root.dataset.lorefeltActivity === 'posting'
    : path === '/submit' || path.startsWith('/submit/')

  return {
    type: ActivityType.Watching,
    largeImageKey: root.dataset.lorefeltArtwork || ActivityAssets.Logo,
    largeImageText: 'Lorefelt',
    details: root.dataset.lorefeltDetails || (isPosting ? 'Posting a line' : 'Browsing Lorefelt'),
    state: root.dataset.lorefeltState || 'The video game lines that stayed with you.',
    startTimestamp: browsingTimestamp,
  }
}

presence.on('UpdateData', async () => {
  presence.setActivity(getPresenceData())
})
