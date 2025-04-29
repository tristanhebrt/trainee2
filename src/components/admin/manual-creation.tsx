import { useState } from "react";
import styled from "styled-components";
import { createPackage } from '../../lib/firebase';
import { Item } from '../../lib/firebase';

export function ManualCreationSection() {
  const [basicInfo, setBasicInfo] = useState({
    name: "",
    description: "",
    code: "",
    isPublic: false,
  });

  const [items, setItems] = useState({
    cocktails: [] as Item[],
    beers: [] as Item[],
    foods: [] as Item[],
    wines: [] as Item[],
  });

  const [isBasicInfoComplete, setIsBasicInfoComplete] = useState(false);
  const [addingSection, setAddingSection] = useState<null | keyof typeof items>(null);
  const [newItem, setNewItem] = useState({ name: "", description: "", details: "" });

  const [submissionStatus, setSubmissionStatus] = useState<"success" | "failure" | null>(null); // To track submission status

  const handleBasicInfoChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    const updatedInfo = { ...basicInfo, [id]: value };
    setBasicInfo(updatedInfo);

    const { name, description, code } = updatedInfo;
    setIsBasicInfoComplete(Boolean(name.trim() && description.trim() && code.trim()));
  };

  const handlePublicPrivateChange = () => {
    setBasicInfo(prev => ({ ...prev, isPublic: !prev.isPublic }));
  };

  function openAddItem(section: keyof typeof items) {
    setAddingSection(section);
    setNewItem({ name: "", description: "", details: "" });
  }

  function saveNewItem() {
    if (!newItem.name.trim()) {
      alert("Item must have a name.");
      return;
    }
    if (!addingSection) return;

    setItems(prev => ({
      ...prev,
      [addingSection]: [...prev[addingSection], newItem],
    }));

    setAddingSection(null);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isBasicInfoComplete) {
      alert("Please complete Basic Info first.");
      return;
    }

    const hasAtLeastOneItem = Object.values(items).some(section => section.length > 0);
    if (!hasAtLeastOneItem) {
      alert("Please add at least one item before submitting.");
      return;
    }

    try {
      // Assuming you have the userId available in your app (replace with actual user ID)
      const userId = "userId"; // Replace with actual user ID logic

      const packageId = await createPackage(basicInfo, items, userId, basicInfo.isPublic); // Pass data to the function
      console.log('Package created with ID:', packageId);

      // Set success message
      setSubmissionStatus("success");

      // Reset form after submission
      setBasicInfo({ name: "", description: "", code: "", isPublic: false });
      setItems({ cocktails: [], beers: [], foods: [], wines: [] });
      setIsBasicInfoComplete(false);
    } catch (error) {
      console.error('Error creating package:', error);
      // Set failure message
      setSubmissionStatus("failure");
    }
  }

  return (
    <SectionContainer>
      <FormContainer onSubmit={handleSubmit}>
        <SectionTitle>Basic Info</SectionTitle>
        <FormField>
          <label htmlFor="name">Package Name:</label>
          <input
            type="text"
            id="name"
            placeholder="Enter package name"
            value={basicInfo.name}
            onChange={handleBasicInfoChange}
          />
        </FormField>
        <FormField>
          <label htmlFor="description">Description:</label>
          <textarea
            id="description"
            placeholder="Enter package description"
            value={basicInfo.description}
            onChange={handleBasicInfoChange}
          />
        </FormField>
        <FormField>
          <label htmlFor="code">Package Code:</label>
          <input
            type="text"
            id="code"
            placeholder="Enter package code"
            value={basicInfo.code}
            onChange={handleBasicInfoChange}
          />
        </FormField>

        <FormField>
          <ToggleWrapper>
            <ToggleButton
              type="button"
              isOn={basicInfo.isPublic}
              onClick={handlePublicPrivateChange}
            />
            <ToggleLabel>{basicInfo.isPublic ? "Public" : "Private"}</ToggleLabel>
          </ToggleWrapper>
        </FormField>

        {isBasicInfoComplete && (
          <>
            <Divider />
            <SectionTitle>Cocktails</SectionTitle>
            <ItemList>
              {items.cocktails.map((item, idx) => (
                <Items key={idx}>
                  {item.name} - {item.description}
                </Items>
              ))}
            </ItemList>
            <AddItemButton type="button" onClick={() => openAddItem('cocktails')}>
              Add Cocktail
            </AddItemButton>

            <Divider />
            <SectionTitle>Beers</SectionTitle>
            <ItemList>
              {items.beers.map((item, idx) => (
                <Items key={idx}>
                  {item.name} - {item.description}
                </Items>
              ))}
            </ItemList>
            <AddItemButton type="button" onClick={() => openAddItem('beers')}>
              Add Beer
            </AddItemButton>

            <Divider />
            <SectionTitle>Foods</SectionTitle>
            <ItemList>
              {items.foods.map((item, idx) => (
                <Items key={idx}>
                  {item.name} - {item.description}
                </Items>
              ))}
            </ItemList>
            <AddItemButton type="button" onClick={() => openAddItem('foods')}>
              Add Food
            </AddItemButton>

            <Divider />
            <SectionTitle>Wines</SectionTitle>
            <ItemList>
              {items.wines.map((item, idx) => (
                <Items key={idx}>
                  {item.name} - {item.description}
                </Items>
              ))}
            </ItemList>
            <AddItemButton type="button" onClick={() => openAddItem('wines')}>
              Add Wine
            </AddItemButton>
          </>
        )}

        <Divider />
        <SubmitButton type="submit">Confirm Package</SubmitButton>
      </FormContainer>

      {addingSection && (
        <PopupContainer>
          <PopupContent>
            <h3>Add {addingSection.slice(0, -1)}</h3>
            <FormField>
              <label>Name:</label>
              <input
                type="text"
                value={newItem.name}
                onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
              />
            </FormField>
            <FormField>
              <label>Description:</label>
              <textarea
                value={newItem.description}
                onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
              />
            </FormField>
            <FormField>
              <label>Additional Details:</label>
              <textarea
                value={newItem.details}
                onChange={(e) => setNewItem({ ...newItem, details: e.target.value })}
              />
            </FormField>
            <PopupButtonRow>
              <AddItemButton type="button" onClick={saveNewItem}>
                Save
              </AddItemButton>
              <CancelButton type="button" onClick={() => setAddingSection(null)}>
                Cancel
              </CancelButton>
            </PopupButtonRow>
          </PopupContent>
        </PopupContainer>
      )}

      {/* Success or Failure Message */}
      {submissionStatus && (
        <SubmissionMessage status={submissionStatus}>
          {submissionStatus === "success"
            ? "Package created successfully!"
            : "Failed to create package. Please try again."}
        </SubmissionMessage>
      )}
    </SectionContainer>
  );
}

// Styled Components
const ToggleWrapper = styled.div`
  display: flex;
  align-items: center;
`;

const ToggleButton = styled.button<{ isOn: boolean }>`
  width: 50px;
  height: 22px;
  background-color: ${(props) => (props.isOn ? 'var(--accent-highlight)' : 'var(--error-color)')};
  border: none;
  border-radius: 30px;
  position: relative;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:before {
    content: '';
    position: absolute;
    top: 4px;
    left: ${(props) => (props.isOn ? '30px' : '4px')};
    width: 15px;
    height: 15px;
    background-color: var(--primary-text);
    border-radius: 50%;
    transition: left 0.3s ease;
  }
`;

const ToggleLabel = styled.span`
  margin-left: 10px;
  font-size: 16px;
  color: var(--accent);
`;

const SubmissionMessage = styled.div<{ status: "success" | "failure" }>`
  margin-top: 1rem;
  padding: 1rem;
  border-radius: 10px;
  background-color: ${({ status }) => (status === "success" ? "green" : "red")};
  color: white;
  text-align: center;
  font-size: 1rem;
`;

const SectionContainer = styled.section`
    width: 100%;
    height: auto;
    display: flex;
    flex-direction: column;
    align-items: left;
    text-align: left;
    margin: 0 1rem 1rem 1rem;
    padding: 1rem;
    border: 1px solid var(--accent);
    border-radius: 10px;
    background-color: var(--solid-background);
    color: var(--primary-text);
    position: relative;
`;

const FormContainer = styled.form`
  width: 100%;
  max-width: 600px; /* Adjust the max-width for a better layout */
  height: auto;
  display: flex;
  flex-direction: column;
  margin: 1rem auto; /* Center form horizontally */
  border-radius: 10px;
  background-color: var(--solid-background);
`;


const SectionTitle = styled.h2`
    font-size: 1.2rem;
    margin: 1rem 0 0.5rem 0;
    color: var(--primary-text);
`;

const FormField = styled.div`
    width: 100%;
    display: flex;
    flex-direction: column;
    margin-bottom: 1rem;

    label {
        font-size: 1rem;
        margin-bottom: 0.5rem;
    }

    input, textarea {
        width: 100%;
        padding: 0.5rem;
        border-radius: 5px;
        border: 1px solid var(--accent);
        background-color: var(--background);
        color: var(--primary-text);
    }
`;

const SubmitButton = styled.button`
    padding: 0.75rem 1.5rem;
    border: none;
    border-radius: 5px;
    background-color: var(--accent);
    font-size: 1rem;
    color: var(--primary-text);
    font-weight: bold;
    cursor: pointer;
    margin-top: 1rem;
    transition: background-color 0.2s;

    &:hover {
        background-color: var(--accent-hover);
    }
`;

const AddItemButton = styled.button`
    padding: 0.3rem 0.7rem;
    border: none;
    border-radius: 5px;
    background-color: var(--accent);
    color: var(--solid-background);
    font-size: 0.9rem;
    cursor: pointer;
    margin: 0.5rem 0;
    transition: background-color 0.2s;

    &:hover {
        background-color: var(--accent-hover);
    }
`;

const CancelButton = styled(AddItemButton)`
    background-color: var(--background);
    color: var(--primary-text);
    border: 1px solid var(--accent);

    &:hover {
        background-color: var(--solid-background);
    }
`;

const Divider = styled.hr`
    margin: 1rem 0;
    border: 0;
    border-top: 1px solid var(--accent);
`;

const ItemList = styled.ul`
    list-style: none;
    padding: 0;
    margin: 0;
`;

const Items = styled.li`
    margin-bottom: 0.5rem;
`;

const PopupContainer = styled.div`
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0,0,0,0.5);
    display: flex;
    align-items: center;
    justify-content: center;
`;

const PopupContent = styled.div`
    background: var(--solid-background);
    padding: 2rem;
    border-radius: 10px;
    width: 300px;
    display: flex;
    flex-direction: column;
`;

const PopupButtonRow = styled.div`
    display: flex;
    justify-content: space-between;
    margin-top: 1rem;
`;

