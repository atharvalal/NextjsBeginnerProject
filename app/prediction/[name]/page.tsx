const getPredictedAge = async (name: String) => {
    const res = await fetch(`https://api.agify.io/?name=${name}`);
    return res.json();
};
const getPredictedGender = async (name: String) => {
    const res = await fetch(`https://api.genderize.io/?name=${name}`);
    return res.json();
};
const getPredictedCountry = async (name: String) => {
    const res = await fetch(`https://api.nationalize.io/?name=${name}`);
    return res.json();
};
interface Params {
    params: { name: string };
}
export default async function page({ params }: Params) {
    const ageData = getPredictedAge(params.name)
    const genderData = getPredictedGender(params.name)
    const countryData = getPredictedCountry(params.name)
    const [age, gender, country] = await Promise.all([ageData, genderData, countryData])
    
    return (

        <div className="min-h-60 flex mx-auto bg-white rounded-xl shadow-md overflow-hidden md:max-w-2xl m-5 p-4 justify-center items-center" >
        <div className="p-8">
          <div className="uppercase tracking-wide text-md text-indigo-500 font-bold">
            Personal Info
          </div>
          <div className=" uppercase block mt-2 text-md leading-tight font-medium text-black ">
            Age: {age?.age}
          </div>
          <div className=" uppercase block mt-2 text-md leading-tight font-medium text-black ">
            Gender: {gender?.gender}
          </div>
          <div className=" uppercase block mt-2 text-md leading-tight font-medium text-black ">
            Nationality: {country?.country[1]?.country_id}
          </div>
        </div>
      </div>
    );
}
