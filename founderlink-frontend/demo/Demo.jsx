import {useState} from 'react'
import {FiFeather, FiGlobe, FiBookOpen, FiArrowUpRight, FiRefreshCw, FiLayers, FiCheckCircle} from 'react-icons/fi'
import {startups, update} from './model'
import './style.css'

const icons = {leaf:FiFeather, orbit:FiGlobe, book:FiBookOpen}
const money = value => '₹' + value.toLocaleString('en-IN')
const roles = ['Investor', 'Founder', 'Co-founder']

function Logo({item}) {
  const Icon = icons[item.icon]
  return <span className="logo" style={{background:item.tint, color:item.color}}><Icon/></span>
}

export default function Demo() {
  const [items,setItems] = useState(startups)
  const [index,select] = useState(0)
  const [role,switchRole] = useState(0)
  const [amount,choose] = useState(25000)
  const item = items[index]
  const remaining = item.goal - item.raised
  const percent = Math.floor(item.raised * 100 / item.goal)
  const pending = item.status === 'Pending'
  const act = action => setItems(items.map(row => row === item ? update(row,action) : row))
  function reset() {
    setItems(startups)
    select(0)
    switchRole(0)
    choose(25000)
  }

  return <>
    <nav><strong><FiLayers/> FounderLink</strong><span>Interactive demo</span>
      <a href="https://github.com/Sureshcheemala/founderlink-ci-cd">Source <FiArrowUpRight/></a>
    </nav>
    <main>
      <header><div><h1>Explore startups</h1>
        <p>Choose a startup, then switch roles to fund it or build its team.</p></div>
        <button className="reset" onClick={reset}><FiRefreshCw/> Reset demo</button>
      </header>
      <div className="grid">
        <aside>
          <small>Startups · {items.length}</small>
          {items.map((row,i)=><button className="card" key={row.name} aria-pressed={i===index} onClick={()=>{select(i);choose(25000)}}>
            <Logo item={row}/><span><b>{row.name}</b>{row.sector} · {row.city}</span>
            <em>{Math.floor(row.raised*100/row.goal)}%</em>
          </button>)}
          <div className="note">Fictional data only. No money moves or emails are sent. Refresh to clear your session.</div>
        </aside>
        <article>
          <section style={{'--accent':item.color}}>
            <div className="identity"><Logo item={item}/><div><h2>{item.name}</h2>{item.stage} · {item.sector} · {item.city}</div></div>
            <p>{item.pitch}</p>
            <div className="metric"><span><b>{money(item.raised)}</b> of {money(item.goal)}</span><strong>{percent}% funded</strong></div>
            <div className="track"><div style={{width:percent+'%'}}/></div>
          </section>
          <div className="tabs">{roles.map((label,i)=><button key={label} aria-pressed={i===role} onClick={()=>switchRole(i)}>{label}{i===2 && pending?' •':''}</button>)}</div>
          <div className="action" aria-live="polite">
            {role===0 ? <>
              <h3>{remaining?'Simulate an investment':'Funding goal reached'}</h3>
              {remaining>0 && <>
                <div className="choices">{[25000,50000,100000].map(n=><button key={n} disabled={n>remaining} aria-pressed={amount===n} onClick={()=>choose(n)}>{money(n)}</button>)}</div>
                <button className="primary" onClick={()=>{act(amount);choose(Math.min(amount,remaining-amount))}}>Simulate {money(amount)} investment</button>
              </>}
              {item.invested>0 && <p><FiCheckCircle/> Your simulated total for {item.name} is {money(item.invested)}.</p>}
            </> : <>
              <h3>{item.role} · {item.name}</h3>
              {role===1 && !item.status && <><p>Invite {item.person} to join your startup as a co-founder.</p>
                <button className="primary" onClick={()=>act('invite')}>Invite {item.person}</button></>}
              {role===1 && pending && <><p>Invitation pending. Switch to {item.person}’s view to respond.</p>
                <button className="primary" onClick={()=>switchRole(2)}>Respond as {item.person} →</button></>}
              {role===2 && !item.status && <><p>No invitation yet. Send one from the founder’s view first.</p>
                <button className="primary" onClick={()=>switchRole(1)}>Switch to Founder →</button></>}
              {role===2 && pending && <><p>{item.person}, you’ve been invited to join {item.name}.</p>
                <div className="choices"><button className="primary" onClick={()=>act('Accepted')}>Accept invitation</button><button onClick={()=>act('Declined')}>Decline</button></div></>}
              {item.status && !pending && <p>{item.status==='Accepted' ? item.person+' joined '+item.name+' as a co-founder.' : item.person+' declined the invitation.'} Reset the demo to try again.</p>}
            </>}
          </div>
        </article>
      </div>
      <footer><a href="../">← Suresh Cheemala</a><a href="../founderlink.html">Trace an invitation through Spring Boot →</a></footer>
    </main>
  </>
}
