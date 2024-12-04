
const isDate = ( value ) => {

    if ( !value ) {
        return false;
    }

    const date = new Date(value).getTime();
    return !isNaN( date );
    
}

module.exports = { isDate };


