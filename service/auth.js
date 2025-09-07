const mapwithUserId = new Map();

function setuser (user,id) {
    mapwithUserId.set( id ,user)
}

function getuser (id) {
    return mapwithUserId.get(id);
}

module.exports = {setuser,getuser}