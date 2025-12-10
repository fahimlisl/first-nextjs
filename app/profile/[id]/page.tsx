export default async function UserProfilePage({params}:any){
    const {id} = await params;
    return (
        <div>
            <p>Profile</p>
            <hr />
            <p className="text-4xl">Proile PAge is <span className="text-green-600">{id}</span></p>
        </div>
    )
}