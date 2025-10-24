import React from 'react'

function index(props) {
  return (
    <div>

        <header>

            {props.children}
        </header>
    </div>
  )
}

export default index