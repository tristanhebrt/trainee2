import { useState } from "react";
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
  const [packageName, setPackageName] = useState("");
  const [packageCode, setPackageCode] = useState("");
  const [packageDescription, setPackageDescription] = useState("");
  const [isPublic, setIsPublic] = useState(false);
  const [lists, setLists] = useState<Lists | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);
  const [submissionStatus, setSubmissionStatus] = useState<"success" | "failure" | null>(null);

  const handlePublicPrivateChange = () => {
    setIsPublic(prev => !prev);
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setSelectedFileName(file.name);

    const reader = new FileReader();
    reader.onload = async (e) => {
      const text = e.target?.result as string;
      try {
        const sandboxedCode = `
          const exports = {};
          (function() {
            try {
              ${text}
              exports.ALORA_COCKTAILS = ALORA_COCKTAILS;
              exports.ALORA_BEERS = ALORA_BEERS;
              exports.ALORA_APPETIZERS = ALORA_APPETIZERS;
              exports.ALORA_SALADS = ALORA_SALADS;
              exports.WHITE_WINES = WHITE_WINES;
            } catch (err) {}
          })();
          exports;
        `;

        let extracted;
        try {
          extracted = eval(sandboxedCode);
        } catch {
          throw new Error("Failed to evaluate file content.");
        }

        if (!extracted || typeof extracted !== 'object') {
          throw new Error("Invalid extracted data format.");
        }

        const loadedLists: Lists = {
          cocktails: [],
          beers: [],
          foods: [],
          wines: [],
        };

        for (const key in extracted) {
          const list = extracted[key];
          if (list?.items && Array.isArray(list.items)) {
            switch (list.listType) {
              case 'cocktail':
                loadedLists.cocktails.push(...list.items);
                break;
              case 'beer':
                loadedLists.beers.push(...list.items);
                break;
              case 'food':
                loadedLists.foods.push(...list.items);
                break;
              case 'wine':
                loadedLists.wines.push(...list.items);
                break;
            }
          }
        }

        setLists(loadedLists);
      } catch {
        alert("Failed to load file. Please check the format.");
      }
    };
    reader.readAsText(file);
  };

  const handleConfirm = async () => {
    if (!lists) return;
    setIsLoading(true);

    try {
      const basicInfo = {
        name: packageName,
        description: packageDescription,
        code: packageCode,
        public: isPublic,
      };

      const userId = "example-user-id";

      await createPackage(basicInfo, lists, userId, isPublic);

      setSubmissionStatus("success");
      setPackageName("");
      setPackageCode("");
      setPackageDescription("");
      setLists(null);
    } catch {
        setSubmissionStatus("failure");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SectionContainer>
        <FormContainer>
            <SectionTitle>Basic Info</SectionTitle>
            <FormField>
                <label htmlFor="name">Package Name:</label>
                <input
                    type="text"
                    id="name"
                    placeholder="Enter package name"
                    value={packageName}
                    onChange={(e) => setPackageName(e.target.value)}
                />
            </FormField>
            <FormField>
                <label htmlFor="description">Description:</label>
                <textarea
                    id="description"
                    placeholder="Enter package description"
                    value={packageDescription}
                    onChange={(e) => setPackageDescription(e.target.value)}
                />
            </FormField>
            <FormField>
                <label htmlFor="code">Package Code:</label>
                <input
                    type="text"
                    id="code"
                    placeholder="Enter package code"
                    value={packageCode}
                    onChange={(e) => setPackageCode(e.target.value)}
                />
            </FormField>
            <CleanFormField>
            <ToggleWrapper>
                <ToggleButton
                    type="button"
                    isOn={isPublic}
                    onClick={handlePublicPrivateChange}
                />
                <ToggleLabel>{isPublic ? "Public" : "Private"}</ToggleLabel>
            </ToggleWrapper>
            </CleanFormField>
            <CleanFormField>
                <FileUploadLabel disabled={!packageName || !packageCode || !packageDescription}>
                {selectedFileName || "Choose File"}
                <HiddenFileInput
                    type="file"
                    accept=".js"
                    onChange={handleFileUpload}
                    disabled={!packageName || !packageCode || !packageDescription}
                />
                </FileUploadLabel>
            </CleanFormField>
            {(!packageName || !packageCode || !packageDescription) && (
                <small style={{ color: 'var(--accent)' }}>
                    Fill out all fields before uploading a file
                </small>
            )}
            <Divider />
            {lists && (
                <PreviewContainer>
                    <h4>Preview</h4>
                    <ul>
                        <li>Cocktails: {lists.cocktails.length}</li>
                        <li>Beers: {lists.beers.length}</li>
                        <li>Foods: {lists.foods.length}</li>
                        <li>Wines: {lists.wines.length}</li>
                    </ul>
                </PreviewContainer>
            )}
            <SubmitButton
            onClick={handleConfirm}
            disabled={!lists || isLoading}
            >
            {isLoading ? "Uploading..." : "Confirm Package"}
            </SubmitButton>
            {/* Success or Failure Message */}
            {submissionStatus && (
                <SubmissionMessage status={submissionStatus}>
                {submissionStatus === "success"
                    ? "Package created successfully"
                    : "Failed to create package"}
                </SubmissionMessage>
            )}
        </FormContainer>
        
    </SectionContainer>
  );
}

// Styled Components
const SectionContainer = styled.section`
  width: 100%;
  height: auto;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
  margin: 0 1rem 1rem 1rem;
  padding: 1rem;
  border: 1px solid var(--accent);
  border-radius: 10px;
  background-color: var(--solid-background);
  color: var(--primary-text);
  position: relative;
`;

const SectionTitle = styled.h2`
    font-size: 1.2rem;
    margin: 1rem 0 0.5rem 0;
    color: var(--primary-text);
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

    small {
        color: var(--accent);
    }
`;

const CleanFormField = styled.div`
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
        background-color: var(--background);
        color: var(--primary-text);
    }
`;

const HiddenFileInput = styled.input`
  display: none;
`;

const FileUploadLabel = styled.label<{ disabled: boolean }>`
  padding: 0.75rem 1.5rem;
  background-color: ${(props) => (props.disabled ? 'var(--error-color)' : 'var(--accent)')};
  color: var(--primary-text);
  font-weight: bold;
  border-radius: 5px;
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};
  text-align: center;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: ${(props) => (props.disabled ? 'var(--error-color)' : 'var(--accent-highlight)')};
  }
`;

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

const Divider = styled.hr`
    margin: 1rem 0;
    border: 0;
    border-top: 1px solid var(--accent);
`;

const PreviewContainer = styled.div`
  background: var(--solid-background);
  padding: 1rem;
  border: 1px solid var(--accent);
  border-radius: 8px;
  margin-top: 1rem;
  font-size: 0.95rem;
  color: var(--primary-text);

  h4 {
    margin-bottom: 0.5rem;
    color: var(--accent);
  }

  ul {
    list-style: none;
    padding-left: 0;
    margin: 0;

    li {
      margin-bottom: 0.25rem;
    }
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

const SubmissionMessage = styled.div<{ status: "success" | "failure" }>`
  margin-top: 1rem;
  padding: 1rem;
  border-radius: 10px;
  background-color: ${({ status }) => (status === "success" ? 'var(--success-color)' : 'var(--error-color)')};
  color: white;
  text-align: center;
  font-size: 1rem;
`;
