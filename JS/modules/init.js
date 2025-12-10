export async function loadEmployees() {
    try {
        const response = await fetch('../../data/Employees.json');

        if (!response.ok) {
            throw new Error('Failed to load employee data');
        }

        const data = await response.json();
        return data;

    } catch (error) {
        console.error("Error loading employees:", error);
        return []; // Prevent crash
    }
}