"use strict"
{
    const userList = [
        {nombre: "Ana Márquez Sete", DNI: "21147465T", edad: 6}, 
        {nombre: "Álvaro García Molina", DNI: "24545535G", edad: 32}, 
        {nombre: "Paloma González Mújica", DNI: "45678912L", edad: 4}, 
        {nombre: "Alberto García Álvarez", DNI: "79753330W", edad: 14}
    ]

    // -----------
    // EJERCICIO 1

    /**
     * Replaces all accents [Á-ú] with their normalized variants.
     * @param {string} word Word to be converted
     * @returns Converted string without accents
     */
    function replaceAccents(word) {
        let convertedWord = "";
        for (let index = 0; index < word.length; index++) {
            const letter = word[index];
            switch (letter) {
                case "á":
                    convertedWord += "a";
                    break;
                case "é":
                    convertedWord += "e";
                    break;
                case "í":
                    convertedWord += "i";
                    break;
                case "ó":
                    convertedWord += "o";
                    break;
                case "ú":
                    convertedWord += "u";
                    break;
                default:
                    convertedWord += letter;
                    break;
            }
        }

        return convertedWord;
    }

    /**
     * From an user list with a name, creates an username for each of them,
     * assuming that each user has a name, two surnames and an ID. 
     * @param {Array} list User list
     * @returns Array of usernames
     */
    function createUsers(list) {
        return list.map((user) => {
            let splittedName = user.nombre.split(" ");
    
            let usernameText = (splittedName[0][0] + splittedName[1].slice(0,3) + splittedName[2].slice(0,3)).toLowerCase()
            return replaceAccents(usernameText) + user.DNI.slice(5,8);
        });
    }

    console.log('EJERCICIO 1');
    console.log(createUsers(userList));

    // -----------
    // EJERCICIO 2

    /**
     * From an user list, validate their IDs (DNIs).
     * @param {Array} list User list
     * @returns Array with valid IDs
     */
    function IDFilter(list) {
        const regex = new RegExp(/^[0-9]{8}[A-z]{1}$/); 
        const result = list.filter((user) => {
            const characterArray = ['T','R','W','A','G','M','Y','F','P','D','X','B','N','J','Z','S','Q','V','H','L','C','K','E'];
            const numericPart = Number(user.DNI.slice(0, 8));

            if (regex.test(user.DNI) && user.DNI[8] == characterArray[numericPart % 23])
                return user.DNI;
        });

        return result.map((user) => user.DNI);
    }

    console.log('EJERCICIO 2');
    console.log(IDFilter(userList));

    // -----------
    // EJERCICIO 3

    /**
     * From an user list, sort it from oldest to youngest.
     * @param {Array} list User list
     * @returns User list sorted by age (oldest to youngest)
     */
    function sortUsersByAge(list) {
        return list.sort((a, b) => b.edad - a.edad);
    }

    console.log('EJERCICIO 3');
    console.log(sortUsersByAge(userList))

    // -----------
    // EJERCICIO 4

    /**
     * From an user list, return those whose halves are not prime.
     * @param {Array} list User list
     * @returns Array of ages
     */
    function filterAgesBySelfInHalf(list) {
        let result = list.filter((user) => {
            let isPrimeNumber = true;
            let halfAge = user.edad / 2
            for (let index = 2; index < halfAge; index++) {
                if (halfAge % index == 0) {
                    isPrimeNumber = false;
                    break;
                }
            }

            return isPrimeNumber
        });

        result = result.map((user) => user.edad);
        return result.sort((a, b) => a - b);
    }

    console.log('EJERCICIO 4');
    console.log(filterAgesBySelfInHalf(userList));
}