import React from 'react'
import withLookCard from './HOC/withLookCard'
import Alpha from "./components/Alpha"
import Beta from "./components/Beta"
import Gama from "./components/Gama"
import withBorder from './HOC/withBorder'

const App = () => {
  const AplhaWithCard = withLookCard(Alpha)
  const BetaWithCard = withLookCard(Beta)
  const GamaWithCard = withLookCard(Gama)

  const AlphaWithBorder = withBorder(Alpha)
  const BetaWithBorder = withBorder(Beta)
  const GamaWithBorder = withBorder(Gama)
  return (
    <div>
      <AplhaWithCard name="mohammed" />
      <BetaWithCard name="papa" />
      <GamaWithCard name="haider" />

      <AlphaWithBorder />
      <BetaWithBorder />
      <GamaWithBorder />
    </div>
  )
}

export default App