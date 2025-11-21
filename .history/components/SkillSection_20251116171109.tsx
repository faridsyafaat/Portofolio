import Image from 'next/image';

export default function SkillSection() {
  return (
    <section 
    id="About"
    className='bg-base-white custom-container justify-center text-center'>
      <button className='rounded-full border border-gray-300 bg-white px-4 text-sm font-semibold text-black transition hover:bg-gray-100'>
        SKILL
      </button>
      <h1 className='text-4xl font-bold text-black'>Skillset</h1>

      {/* Kiri */}
      <div className=''>
            <Image
              src='/icon/dashboard.png'
              width={50}
              height={50}
              alt='Dashboard icon'
              className='rounded-xl bg-purple-100 p-2'
            />
            <div className='flex flex-col'>
              <h3 className='text-lg font-semibold text-black'>
                Dashboard Saas
              </h3>
              <p className='text-sm text-gray-600'>7 Project</p>
            </div>
          </div>

          {/* Item 3 */}
          <div className='flex items-center gap-4 rounded-lg bg-white p-2'>
            <Image
              src='/icon/company.png'
              width={50}
              height={50}
              alt='Company icon'
              className='rounded-xl bg-pink-100 p-2'
            />
            <div className='flex flex-col'>
              <h3 className='text-lg font-semibold text-black'>
                Company Profile
              </h3>
              <p className='text-sm text-gray-600'>12 Project</p>
            </div>
          </div>
      

         {/* Item 4 */}
          <div className='flex items-center gap-4 rounded-lg bg-white p-2'>
            <Image
              src='/icon/company.png'
              width={50}
              height={50}
              alt='Company icon'
              className='rounded-xl bg-pink-100 p-2'
            />
            <div className='flex flex-col'>
              <h3 className='text-lg font-semibold text-black'>
                Company Profile
              </h3>
              <p className='text-sm text-gray-600'>12 Project</p>
            </div>
          </div>
        
        {/* Item 4 */}
          <div className='flex items-center gap-4 rounded-lg bg-white p-2'>
            <Image
              src='/icon/company.png'
              width={50}
              height={50}
              alt='Company icon'
              className='rounded-xl bg-pink-100 p-2'
            />
            <div className='flex flex-col'>
              <h3 className='text-lg font-semibold text-black'>
                Company Profile
              </h3>
              <p className='text-sm text-gray-600'>12 Project</p>
            </div>
          </div>
        </div>



      {/* Kanan */}
    </section>
  );
}
