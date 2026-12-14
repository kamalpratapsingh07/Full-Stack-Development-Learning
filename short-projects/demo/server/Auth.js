import usersData from './usersDB.json' with {type: "json"}

export default function CheckAuth(req, res, next) {
    const {uid} = req.cookies;

    const user = usersData.find((user) => {
        return user.id === uid
    })

    if(!uid || !user) {
        return res.status(401).json({error : "Not logged!"})
    }
    req.user = user
    next()
}

// export default CheckAuth;