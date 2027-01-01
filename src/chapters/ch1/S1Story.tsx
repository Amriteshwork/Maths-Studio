import { Table } from '../../components/Table'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { RoomExplorer } from './Widgets'

export default function S1Story() {
  return (
    <article>
      <span className="pill">Sections 1.1 and 1.2</span>
      <h1>Where exactly is it?</h1>
      <p className="lead">“Over there” is not an exact place. With two numbers we can name every point of a room, a city or a map.</p>
      <Objectives items={['explain why we need two numbers to name a place on a floor', 'read the corners of things from a floor plan', 'tell a short history of coordinates']} />

      <h2>Reiaan’s new room</h2>
      <p>Reiaan and his sister Shalini have moved to a new city. Reiaan cannot see. Shalini wants him to know his room well. So she makes a plan with pins and threads, which he can feel with his fingers. 1 cm on the plan is 1 foot in the room.</p>
      <Callout kind="first" title="From first principles: why two numbers?">
        <ul style={{ margin: 0 }}>
          <li>Start in a corner of the room. Walk along one wall, and count your steps. This is the first number.</li>
          <li>Turn by a right angle, and walk into the room. Count again. This is the second number.</li>
          <li>One number is not enough: after the first walk, a whole line of places is still possible.</li>
        </ul>
      </Callout>
      <RoomExplorer />
      <Callout kind="think">
        The plan shows the floor. Why can we not mark the exact place of a window?
        <Reveal>A window is at a certain height. The plan shows only right–left and front–back. For the height we need a third number.</Reveal>
      </Callout>
      <Callout kind="teacher">
        Let one student close their eyes. The others guide them to a desk, only with instructions like “4 steps forward, 2 steps to the right”. Then ask: what do we have to agree on first? (The starting point, the directions, and the length of a step.) These are the origin, the axes and the unit.
      </Callout>

      <h2>A very old idea</h2>
      <p>People used grids long before they wrote coordinates.</p>
      <div style={{ overflowX: 'auto' }}>
        <Table
          head={['When', 'Who', 'What']}
          rows={[
            ['thousands of years ago', 'Sindhu–Sarasvatī Civilisation', 'streets in a North–South and East–West grid'],
            ['about 800 BCE', 'Baudhāyana', 'geometry with N–S and E–W lines'],
            ['about 150 CE', 'Ptolemy', 'latitudes and longitudes of thousands of places, also of Ujjayinī'],
            ['499 CE', 'Āryabhaṭa', 'sines, and coordinates in the sky'],
            ['628 CE', 'Brahmagupta', 'rules for zero and negative numbers'],
            ['about 1000 CE', 'Al-Bīrūnī', 'coordinates of cities across Asia'],
            ['about 1100 CE', 'Omar Khayyām', 'algebra problems solved with geometry'],
            ['1636 and 1637', 'Fermat and Descartes', 'every point of the plane is a pair of numbers'],
          ]}
        />
      </div>
      <Callout kind="warn" title="Two dates to correct in the textbook">
        Page 1 writes “Baudhāyana (c. 800 C.E.)” and “Ptolemy (c. 150 BCE)”. It should be 800 <b>BCE</b> and 150 <b>CE</b>.
      </Callout>
      <Callout kind="life">
        Seats in a cinema (row and number), cells in a spreadsheet (B7), squares on a chessboard (e4) and GPS on your phone: all of them use two numbers or signs for one place.
      </Callout>
    </article>
  )
}
