import React from 'react'
import Button from './Button'

const Form = ({ reqType, setReqType }) => {
  return (
    <>
      <p className='mt-10 mx-auto p-3 text-center text-sm font-semibold text-green-800 border rounded-xl bg-green-100'>Press any button to see the data....</p>
      <form
        onSubmit={(e) => e.preventDefault()}
        className="w-full flex flex-row justify-center p-5"
      >
        <Button buttonText="users" reqType={reqType} setReqType={setReqType} />

        <Button buttonText="posts" reqType={reqType} setReqType={setReqType} />

        <Button
          buttonText="comments"
          reqType={reqType}
          setReqType={setReqType}
        />
      </form>
    </>
  );
};

export default Form
