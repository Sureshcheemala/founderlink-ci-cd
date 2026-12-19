export const startups = [
  {name:'Canopy', sector:'Climate', icon:'leaf', color:'#12634f', tint:'#dcf6df', city:'Bengaluru', stage:'Seed', raised:650000, goal:1000000, role:'Data engineer', person:'Mira', pitch:'We help small farms plan irrigation using soil sensors and local weather forecasts.'},
  {name:'Orbit Labs', sector:'Logistics', icon:'orbit', color:'#5140b1', tint:'#ebe6ff', city:'Hyderabad', stage:'Pre-seed', raised:300000, goal:750000, role:'Backend developer', person:'Dev', pitch:'We group orders from nearby shops into shared delivery routes for independent couriers.'},
  {name:'Fold', sector:'Education', icon:'book', color:'#a44320', tint:'#ffe9d6', city:'Pune', stage:'Seed', raised:1200000, goal:1500000, role:'Product designer', person:'Anika', pitch:'We turn classroom notes into short practice sessions that work offline on low-cost phones.'}
]

export function update(company, action) {
  if (action === 'invite' && !company.status) return {...company, status:'Pending'}
  if (company.status === 'Pending' && ['Accepted','Declined'].includes(action))
    return {...company, status:action}
  if (Number.isSafeInteger(action) && action > 0 && action <= company.goal - company.raised)
    return {...company, raised:company.raised + action, invested:(company.invested || 0) + action}
  return company
}
