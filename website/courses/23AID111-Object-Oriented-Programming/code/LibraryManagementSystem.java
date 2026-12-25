import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

class Book {
    private final int id;
    private final String title;
    private final String author;
    private boolean available;

    public Book(int id, String title, String author) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.available = true;
    }

    public int getId() { return id; }
    public String getTitle() { return title; }
    public boolean isAvailable() { return available; }
    public void issue() { available = false; }
    public void returnBook() { available = true; }

    public String toString() {
        return id + " | " + title + " | " + author + " | " + (available ? "Available" : "Issued");
    }
}

class LibraryService {
    private final List<Book> books = new ArrayList<>();

    public void addBook(Book book) { books.add(book); }

    public void displayAvailableBooks() {
        boolean found = false;
        for (Book book : books) {
            if (book.isAvailable()) {
                System.out.println(book);
                found = true;
            }
        }
        if (!found) System.out.println("No available books.");
    }

    public void searchByTitle(String title) {
        boolean found = false;
        for (Book book : books) {
            if (book.getTitle().toLowerCase().contains(title.toLowerCase())) {
                System.out.println(book);
                found = true;
            }
        }
        if (!found) System.out.println("No matching books found.");
    }

    public boolean issueBook(int id) {
        for (Book book : books) {
            if (book.getId() == id && book.isAvailable()) {
                book.issue();
                return true;
            }
        }
        return false;
    }

    public boolean returnBook(int id) {
        for (Book book : books) {
            if (book.getId() == id && !book.isAvailable()) {
                book.returnBook();
                return true;
            }
        }
        return false;
    }
}

public class LibraryManagementSystem {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        LibraryService library = new LibraryService();
        library.addBook(new Book(1, "Clean Code", "Robert C. Martin"));
        library.addBook(new Book(2, "The Pragmatic Programmer", "Andrew Hunt"));

        while (true) {
            System.out.println("\n1. Add Book");
            System.out.println("2. Display Available Books");
            System.out.println("3. Search for Books");
            System.out.println("4. Issue Book");
            System.out.println("5. Return Book");
            System.out.println("0. Exit");
            System.out.print("Choose an option: ");

            String choice = input.nextLine();
            if (choice.equals("0")) break;
            if (choice.equals("1")) {
                System.out.print("Book ID: ");
                int id = Integer.parseInt(input.nextLine());
                System.out.print("Title: ");
                String title = input.nextLine();
                System.out.print("Author: ");
                String author = input.nextLine();
                library.addBook(new Book(id, title, author));
                System.out.println("Book added successfully.");
            } else if (choice.equals("2")) {
                library.displayAvailableBooks();
            } else if (choice.equals("3")) {
                System.out.print("Enter title: ");
                library.searchByTitle(input.nextLine());
            } else if (choice.equals("4")) {
                System.out.print("Enter book ID: ");
                System.out.println(library.issueBook(Integer.parseInt(input.nextLine()))
                    ? "Book issued successfully." : "Book unavailable or not found.");
            } else if (choice.equals("5")) {
                System.out.print("Enter book ID: ");
                System.out.println(library.returnBook(Integer.parseInt(input.nextLine()))
                    ? "Book returned successfully." : "Book not found or already available.");
            } else {
                System.out.println("Invalid option.");
            }
        }
        input.close();
    }
}
