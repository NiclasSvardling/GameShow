import './StartPageStyle.scss'

export const StartPage: React.FC = () => {
  return (
    <main className='launch-screen'>
      <div className='launch-grid' aria-hidden='true' />
      <div className='launch-disc' aria-hidden='true' />
      <div className='launch-orbit launch-orbit--outer' aria-hidden='true' />
      <div className='launch-orbit launch-orbit--inner' aria-hidden='true' />
      <div className='launch-corner launch-corner--left' aria-hidden='true'>
        BROADCAST SYSTEM <span>ONLINE</span>
      </div>
      <div className='launch-corner launch-corner--right' aria-hidden='true'>
        GS <span>01</span>
      </div>

      <section className='launch-content' aria-labelledby='launch-title'>
        <div className='launch-kicker'>
          <span className='launch-led' />
          LIVE GAME SHOW EXPERIENCE
          <span className='launch-kicker-line' />
        </div>

        <h1 className='launch-title' id='launch-title'>
          <span>GAME</span>
          <span className='launch-title-accent'>SHOW</span>
        </h1>

        <p className='launch-subtitle'>THE STAGE IS SET.</p>

        <div className='launch-status'>
          <span className='launch-status-dot' />
          SHOW STARTING SOON
        </div>

        <div className='launch-games' aria-label='Games in the lineup'>
          <span>TRIVIA</span>
          <i />
          <span>JEOPARDY</span>
          <i />
          <span>MYSTERY IMAGE</span>
          <i />
          <span>AND MORE</span>
        </div>
      </section>

      <div className='launch-bottom-line' aria-hidden='true'>
        <span>READY WHEN YOU ARE</span>
        <span>PRESS T TO TAKE CONTROL</span>
      </div>
    </main>
  )
}
