import React, { forwardRef } from 'react'

const BeforeInput = (props, ref) => {

    return (
        <div>
            <input ref={ref} type="text" placeholder='enter name' />
        </div>
    )
}

export default forwardRef(BeforeInput)