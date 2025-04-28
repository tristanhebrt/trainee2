import styled from "styled-components";
import { createPackage } from "../../lib/firebase";
import { Item } from "../../lib/firebase/types";

interface Lists {
  cocktails: Item[];
  beers: Item[];
  foods: Item[];
  wines: Item[];
}

export function ImportFileComponent() {
  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (e) => {
      const text = e.target?.result as string;
      try {
        console.log("File content read successfully:", text);

        // Modify the sandbox code to ensure the values are returned in `exports`
        const sandboxedCode = `
          const exports = {}; // Container to hold the evaluated data
          (function() {
            try {
              ${text} // Execute the user's code
              exports.ALORA_COCKTAILS = ALORA_COCKTAILS;
              exports.ALORA_BEERS = ALORA_BEERS;
              exports.ALORA_APPETIZERS = ALORA_APPETIZERS;
              exports.ALORA_SALADS = ALORA_SALADS;
              exports.WHITE_WINES = WHITE_WINES;
            } catch (err) {
              console.error("Error in file execution:", err);
            }
          })();
          exports; // Return the evaluated data directly
        `;

        // Use eval to run the file in a controlled context
        let extracted;
        try {
          extracted = eval(sandboxedCode);
        } catch (err) {
          console.error("Failed to evaluate file content:", err);
          throw new Error("Failed to evaluate file content.");
        }

        // Log the raw extracted data
        console.log("Raw Extracted Data:", extracted);

        // Check if the extracted object contains the expected keys
        if (!extracted || typeof extracted !== 'object') {
          console.error("Invalid extracted data format:", extracted);
          throw new Error("Invalid extracted data format.");
        }

        // Check for the existence of the lists (this should help identify if data is extracted correctly)
        console.log("ALORA_COCKTAILS:", extracted.ALORA_COCKTAILS);
        console.log("ALORA_BEERS:", extracted.ALORA_BEERS);
        console.log("ALORA_APPETIZERS:", extracted.ALORA_APPETIZERS);
        console.log("ALORA_SALADS:", extracted.ALORA_SALADS);
        console.log("WHITE_WINES:", extracted.WHITE_WINES);

        // Initialize empty lists for each category
        const lists: Lists = {
          cocktails: [],
          beers: [],
          foods: [],
          wines: [],
        };

        // Loop through the extracted data to categorize items
        for (const key in extracted) {
          const list = extracted[key];
          console.log(`Processing key: ${key}`, list);  // Log the list for each key
          if (list?.items && Array.isArray(list.items)) {
            console.log(`Processing list: ${key}`, list.items);  // Log the items for each list
            switch (list.listType) {
              case 'cocktail':
                lists.cocktails.push(...list.items);
                break;
              case 'beer':
                lists.beers.push(...list.items);
                break;
              case 'food':
                lists.foods.push(...list.items);
                break;
              case 'wine':
                lists.wines.push(...list.items);
                break;
              default:
                console.warn(`Unknown list type: ${list.listType}`);
                break;
            }
          }
        }

        // Log categorized lists to check their contents
        console.log("Categorized Lists:", lists);

        const basicInfo = {
          name: "Imported Package",
          description: "Package imported from file",
          code: "importedPackage",
        };

        // Assume you have the userId (hardcoding for now)
        const userId = "example-user-id";

        // Create the package in the database
        await createPackage(basicInfo, lists, userId);

        alert("File imported successfully!");
      } catch (error) {
        console.error("Error importing file:", error);
        alert("Failed to import file. Please check the format.");
      }
    };
    reader.readAsText(file);
  };

  return (
    <SectionContainer>
        <ContentContainer>
            <h2>Import File</h2>
            <input type="file" accept=".js" onChange={handleFileUpload} />
        </ContentContainer>
    </SectionContainer>
  );
}

// Styled Components
const SectionContainer = styled.section`
    width: 100%;
    height: auto;
    display: flex;
    flex-direction: column;
    align-items: left;
    text-align: left;
    margin: 0 1rem 1rem 1rem;
    border: 1px solid var(--accent);
    border-radius: 10px;
    background-color: var(--solid-background);
    color: var(--primary-text);
    position: relative;
  `;

const ContentContainer = styled.div`
    width: 100%;
    height: auto;
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    align-items: center;
    gap: 1rem;
    text-align: left;
    padding: 1rem;
    border-radius: 10px;
    background-color: var(--background);
`
