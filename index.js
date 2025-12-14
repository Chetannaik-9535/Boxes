const Box = props => {
  //  Write your code here.
  const {className, size} = props
  return (
    <div>
      <div className={className}>
        <p>{size}</p>
      </div>
    </div>
  )
}

const element = (
  //  Write your code here.
  <div className='Box-container'>
    <h1>Boxes</h1>
    <div className='Box-card-container'>
      <Box className='small-Box' size='small' />

      <Box className='Medium-Box' size='Medium' />

      <Box className='Large-Box' size='Large' />
    </div>
  </div>
)

ReactDOM.render(element, document.getElementById('root'))

/*
  git config --global user.email naikc8468@gmail.com
  git config --global user.name Chetannaik-9535

 git remote add origin https://github.com/Chetannaik-9535/Boxes.git
*/