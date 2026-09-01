export default function tabs ({buttons}) {
    return (
        <div className='flex justify-end w-200 gap-2'>
            {buttons.map((b) => <button key={b} className='w-fit h-fit px-1 py-0.5 rounded-xl hover:text-[#696969]'>{b}</button>)}
        </div>
    )
}