import React from 'react'

const Button = ({ reqType, setReqType, buttonText }) => {
    return (
        <button
            className={`px-8 py-2 mx-2 border rounded-sm bg-green-500 hover:bg-red-500 cursor-pointer text-white ${ buttonText === reqType ? "bg-red-500 text-white" : null}`}
            type='button'
            onClick={()=> setReqType(buttonText)}
        >
            {buttonText}
      </button>
  )
};

export default Button
