import Tabs from './tabs.jsx'

const buttons = ['settings', 'sign-in', 'register']

export default function homebar () {
    return (
        <div className='flex justify-between items-center'>
            <img className='w-16 h-16' src='/logo.png' alt='logo'/>
            <Tabs buttons={buttons}></Tabs>
        </div>
    )
}