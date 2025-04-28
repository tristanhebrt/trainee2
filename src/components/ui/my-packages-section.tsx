import styled from "styled-components";
import { PackageCard } from "../ui/package-card";

export function MyPackagesSection() {
    return (
        <MyPackages>
            <PackageCard />
            <PackageCard />
            <PackageCard />
            <PackageCard />
        </MyPackages>
    )
}

// Styled Components
const MyPackages = styled.section`
    max-width: 100%;
    height: auto;
    
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: flex-start;
    align-items: flex-start;
    text-align: left;
    margin: 0;
    padding: 0;
`