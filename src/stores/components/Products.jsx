import React from 'react'
import Mobiles from './Mobiles'
import Computers from './Computers'
import Watches from './Watches'
import Men from './Men'
import Women from './Women'
import Furniture from './Furniture'
import AC from './AC'
import Electronics from './Electronics'
import Fridges from './Fridges'
import Books from './Books'

const Products = () => {
  return (
    <div className='page-inner'>
      <Mobiles />
      <Computers />
      <Watches />
      <Men />
      <Women />
      <Furniture />
      <AC />
      <Electronics />
      <Fridges />
      <Books />
    </div>
  )
}

export default Products