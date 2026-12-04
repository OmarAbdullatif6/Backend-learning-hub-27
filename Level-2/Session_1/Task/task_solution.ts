// 1. Types & Variables
type ItemID = number | string;
type ItemCategory = "electronics" | "books" | "personal";
enum ItemStatus {
  lost = "Lost",
  found = "Found",
  returned = "Returned",
}

let itemID: ItemID = 18;
let category: ItemCategory = "books";
let state: ItemStatus = ItemStatus.returned;

let username = "Omar";
let age = 20;
let isAdult = true;

// 2.Interfaces & Objects

interface LostItem {
  id: ItemID;
  name: string;
  category: ItemCategory;
  status: ItemStatus;
  description?: string;
  readonly reportedAt: Date;
}

const item1:LostItem = {
    id: 18,
    name:"Harry Potter",
    category: "books",
    status: ItemStatus.lost,
    reportedAt: new Date("2026-12-4")
}
const item2:LostItem = {
    id:"ewfohwed",
    name: "Phone Case",
    category : "personal",
    status: ItemStatus.found,
    description:"A Black phone case for A56",
    reportedAt: new Date("2026-12-1")
}

// 3.Functions

function reportItem(name:string, category:ItemCategory, id:ItemID, status:ItemStatus = ItemStatus.lost):LostItem{
    return {
        name,
        id,
        category,
        status,
        reportedAt: new Date()
    }
}

function findItem(items: LostItem[], id:ItemID){
    return items.find(item => item.id === id)
}

// 4. Arrays & Tuples
const reportedItems: LostItem[] = [
    reportItem("Laptop", "electronics", 1),
    reportItem("Jacket", "personal", 99),
    reportItem("Headphones", "electronics", "eyspfve")
]

type LocationTuple = [building: string, roomNumber: number];
const itemLocation: LocationTuple = ["CS Building", 3];
const targetItem = findItem(reportedItems, 1);
if (targetItem) {
  const [building, room] = itemLocation;
  console.log(`"${targetItem.name}" was last seen in ${building}, Room ${room}.`);
}

// 5. Union Types & Type Narrowing

function formatItemID(id: ItemID) {
    if (typeof id === "number") {
        console.log(`ID is a number: ${id}`);
    } else {
        console.log(`ID is a string: ${id.toLowerCase()}`);
    }
}

formatItemID(12)
formatItemID("TescrTEDDv")

// 6. Generics

function wrapInResponse<T>(data: T):{success:boolean, data:T}{
    return {success : true, data}
}

const response = wrapInResponse<LostItem []>(reportedItems)

// 7. Utility Types

function updateItem(item:LostItem, updates: Partial<LostItem>):LostItem {
    const updatedItem:LostItem = {...item, ...updates}
    return updatedItem;
}

// 8. Classes & Access Modifiers

class RescueTeam {
  public readonly teamName: string;
  private items: LostItem[] = [];

  constructor(teamName: string) {
    this.teamName = teamName;
  }

  public addLostItem(item: LostItem) {
    this.items.push(item);
  }

  public displayAllItems() {
    console.log(`${this.teamName} Reported ${this.items.length} Items`);
    if (this.items.length === 0) {
      console.log("No items reported yet.");
      return;
    }

    this.items.forEach((item) => {
      console.log(`${item.id}, ${item.name}, ${item.category}, Status: ${item.status}`);
    });
  }
}