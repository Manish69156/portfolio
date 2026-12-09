import './App.css'

function ContactPage() {
  const handleSubmit = (event) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const subject = `Website project inquiry: ${formData.get('projectType')}`
    const body = [
      `Name: ${formData.get('name')}`,
      `Email: ${formData.get('email')}`,
      `Website type: ${formData.get('projectType')}`,
      '',
      'Project details:',
      formData.get('details'),
    ].join('\n')

    window.location.href = `mailto:manishgrg436@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <div className="site-shell contact-page">
      <header className="nav-wrap">
        <a className="brand" href="/">Manish.dev</a>
        <a className="contact-back" href="/">Back to portfolio <span>↗</span></a>
      </header>

      <main className="contact-page-main">
        <div className="contact-page-intro">
          <p className="kicker">Project inquiry</p>
          <h1>Let&apos;s make something <em>useful.</em></h1>
          <p>Tell me a little about the website you have in mind. I&apos;ll get back to you to discuss the next steps.</p>
        </div>

        <form className="project-form" onSubmit={handleSubmit}>
          <div className="project-form-row">
            <label>
              Your name
              <input name="name" autoComplete="name" required />
            </label>
            <label>
              Email address
              <input name="email" type="email" autoComplete="email" required />
            </label>
          </div>
          <label>
            What type of website do you want to build?
            <select name="projectType" defaultValue="" required>
              <option value="" disabled>Select a project type</option>
              <option>Business website</option>
              <option>Portfolio</option>
              <option>Landing page</option>
              <option>Online store</option>
              <option>Web app or dashboard</option>
              <option>Other</option>
            </select>
          </label>
          <label>
            Tell me about your project
            <textarea name="details" rows="6" placeholder="What should the website do? Any features, goals, or timeline in mind?" required />
          </label>
          <button className="project-form-submit" type="submit">Continue to email <span>↗</span></button>
          <p className="project-form-note">Your email app will open with the message addressed to manishgrg436@gmail.com.</p>
        </form>
      </main>
    </div>
  )
}

export default ContactPage
