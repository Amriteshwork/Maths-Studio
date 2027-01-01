import type { ReactNode } from 'react'
import { StackedChart } from '../../components/Charts'
import { ORDERED } from '../../lib/palette'
import * as D from './data'

export function Table({ head, rows }: { head: ReactNode[]; rows: ReactNode[][] }) {
  return (
    <table className="data">
      <thead>
        <tr>
          {head.map((h, i) => (
            <th key={i}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            {r.map((c, k) => (k === 0 ? <th key={k}>{c}</th> : <td key={k}>{c}</td>))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

const READ_OFF = 'Redrawn from the textbook graph. The values are approximate, because they were read from the printed picture.'

export const FamilyStack = ({ percent }: { percent?: boolean }) => (
  <StackedChart title={percent ? 'Share of spending by category' : 'Spending of three families (₹)'} rows={D.FAMILIES} series={D.CATEGORIES} data={D.SPEND} percent={percent} />
)

export const SpeciesChart = () => (
  <StackedChart vertical title="Number of animal species on the IUCN Red List, by class" rows={D.SPECIES_YEARS} series={D.SPECIES} data={D.SPECIES_DATA} max={15000} note={`${READ_OFF} The totals are exact. Source: IUCN Red List.`} noTable />
)

export const OrbitChart = () => (
  <StackedChart
    vertical
    title="Objects currently orbiting Earth, by year (total so far)"
    rows={D.ORBIT_YEARS}
    series={['Payload objects', 'Other objects']}
    data={D.ORBIT_DATA}
    max={35000}
    every={5}
    note={`${READ_OFF} The textbook graph on page 32 starts in 1960. Source: J. McDowell, General Catalogue of Artificial Space Objects.`}
    noTable
  />
)

export const PlayChart = ({ percent }: { percent?: boolean }) => (
  <StackedChart title={percent ? 'Share of ratings of three plays' : 'Number of ratings of three plays'} rows={D.PLAYS} series={D.STARS} data={D.PLAY_DATA} colors={ORDERED} percent={percent} note={READ_OFF} noTable />
)

export const DisabilityChart = () => (
  <StackedChart
    percent
    title="Disabled persons by age group and type of disability, India (Census 2011)"
    rows={D.DISABILITY_AGES}
    series={D.DISABILITY}
    data={D.DISABILITY_DATA}
    note={`${READ_OFF} “Intellectual” is the group that the 2011 census called “mental retardation”.`}
  />
)

export const PowerChart = ({ percent }: { percent?: boolean }) => <StackedChart title={percent ? 'Share of daily electricity use' : 'Electricity use of a house (kWh)'} rows={['2005', '2025']} series={D.POWER_SERIES} data={D.POWER} percent={percent} />

export const DayByAge = () => <StackedChart vertical percent title="How people in India spend 24 hours, by age group" rows={D.AGE_GROUPS} series={D.ACTIVITIES} data={D.DAY_BY_AGE} note="Values are rounded. Source: National Time Use Survey 2024." />

export const BodyChart = () => <StackedChart percent title="Share of the day in each body state" rows={D.BODY_PEOPLE} series={D.BODY} data={D.BODY_DATA} note="* Sahana’s values are our guess." />

export const BodyTable = () => <Table head={['Hours per day', ...D.BODY]} rows={D.BODY_PEOPLE.map((p, i) => [p.replace('*', ''), ...(i === 3 ? ['?', '?', '?'] : D.BODY_DATA[i])])} />

/** Average price of gold after each transaction in end-of-chapter Question 5. */
export function GoldLine() {
  const pts: [string, number][] = [
    ['(iv)', 115 / 11],
    ['(iii)', 12.5],
    ['O, (vi)', 15],
    ['(v)', 20],
    ['(i)', 22.5],
    ['(ii)', 25],
  ]
  const X = (v: number) => 24 + v * 14.4
  return (
    <svg viewBox="0 0 480 90" className="svgbox" role="img" aria-label="Number line with the average price after each transaction" style={{ maxWidth: 620, margin: '8px 0' }}>
      <line x1={X(0)} x2={X(30)} y1={55} y2={55} stroke="#475569" strokeWidth={2} />
      {[0, 5, 10, 15, 20, 25, 30].map((t) => (
        <g key={t}>
          <line x1={X(t)} x2={X(t)} y1={55} y2={61} stroke="#475569" />
          <text x={X(t)} y={76} fontSize={12} textAnchor="middle" fill="#545a75">
            {t}
          </text>
        </g>
      ))}
      {pts.map(([n, v]) => (
        <g key={n}>
          <circle cx={X(v)} cy={55} r={5.5} fill={v === 15 ? '#1e2235' : '#257de0'} stroke="#fff" strokeWidth={2} />
          <text x={X(v)} y={40} fontSize={13} fontWeight={700} textAnchor="middle" fill="#1e2235">
            {n}
          </text>
        </g>
      ))}
    </svg>
  )
}
