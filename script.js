 let arr = ["This", "is", "a", "sentence."];
        function printOutString() {
            return arr.join(" ");
        }
        document.getElementById("e1").innerHTML = "La frase es: " + printOutString();

        let numbers2 = [1, 2, 4, 5];
        function doubleArray(arr) {
            const doubled = arr.map((number) => number * 2);
            return doubled;
        }
        document.getElementById("e2").innerHTML = "Arreglo original: [" + numbers2.join(", ") + "]. Resultado duplicado: [" + doubleArray(numbers2).join(", ") + "]";

        let numbersForMath = [1, 2, 3, 4];
        const sum = numbersForMath.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
        const product = numbersForMath.reduce((accumulator, currentValue) => accumulator * currentValue, 1);
        document.getElementById("e3").innerHTML = "Arreglo: [" + numbersForMath.join(", ") + "]. La suma es: " + sum + ". El producto es: " + product + ".";

        let student1Courses = ['Math', 'English', 'Programming'];
        let student2Courses = ['Geography', 'Spanish', 'Programming'];
        const commonCourses = student1Courses.filter((course) => {
            return student2Courses.includes(course);
        });
        document.getElementById("e4").innerHTML = "Cursos en común: " + commonCourses.join(", ");

        let people = ["Maria", "Dani", "Luis", "Juan", "Camila"];
        let results5 = [];
        results5.push("1. Arreglo Inicial: [" + people.join(", ") + "]");

        let indexDani = people.indexOf("Dani");
        if (indexDani !== -1) {
            people.splice(indexDani, 1);
        }
        results5.push("2. Después de remover 'Dani': [" + people.join(", ") + "]");

        let indexJuan = people.indexOf("Juan");
        if (indexJuan !== -1) {
            people.splice(indexJuan, 1);
        }
        results5.push("3. Después de remover 'Juan': [" + people.join(", ") + "]");

        let indexLuis = people.indexOf("Luis");
        if (indexLuis !== -1) {
            let luis = people.splice(indexLuis, 1)[0];
            people.unshift(luis);
        }
        results5.push("4. Después de mover 'Luis' al frente: [" + people.join(", ") + "]");

        people.push("Tu Nombre");
        results5.push("5. Después de agregar 'Tu Nombre': [" + people.join(", ") + "]");

        console.log("--- Ejercicio 5: Bucle con BREAK (Tarea 6) ---");
        for (let i = 0; i < people.length; i++) {
            console.log(people[i]);
            if (people[i] === "Maria") {
                break; 
            }
        }
     
        results5.push("6. La iteración se muestra en la Consola (F12). La lista se detiene en 'Maria'.");

        let indexMaria = people.indexOf("Maria");
        results5.push("7. El índice de 'Maria' es: " + indexMaria);

        results5.push("8. Arreglo Final (4 personas): [" + people.join(", ") + "]");

        document.getElementById("e5").innerHTML = results5.join("<br>");