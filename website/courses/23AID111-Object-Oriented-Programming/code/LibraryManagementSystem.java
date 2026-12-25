import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

interface Issueable {
    boolean issueTo(Member member);
    boolean returnFrom(Member member);
}

class Member {
    private final int id;
    private final String name;

    public Member(int id, String name) {
        if (name == null || name.trim().isEmpty()) throw new IllegalArgumentException("Name cannot be empty");
        this.id = id;
        this.name = name.trim();
    }
    public int getId() { return id; }
    public String getName() { return name; }
    public String toString() { return id + " | " + name; }
}

class Book implements Issueable {
    private final int id;
    private final String title;
    private final String author;
    private boolean available = true;
    private Member issuedTo;

    public Book(int id, String title, String author) {
        if (title == null || title.trim().isEmpty()) throw new IllegalArgumentException("Title cannot be empty");
        this.id = id;
        this.title = title.trim();
        this.author = author == null ? "Unknown" : author.trim();
    }
    public int getId() { return id; }
    public String getTitle() { return title; }
    public boolean isAvailable() { return available; }
    public Member getIssuedTo() { return issuedTo; }

    public boolean issueTo(Member member) {
        if (!available) return false;
        available = false;
        issuedTo = member;
        return true;
    }
    public boolean returnFrom(Member member) {
        if (available || member == null || issuedTo == null || issuedTo.getId() != member.getId()) return false;
        available = true;
        issuedTo = null;
        return true;
    }
    public String describe() { return id + " | " + title + " | " + author + " | " + (available ? "Available" : "Issued to " + issuedTo.getName()); }
}

class ReferenceBook extends Book {
    private final String section;
    public ReferenceBook(int id, String title, String author, String section) {
        super(id, title, author);
        this.section = section;
    }
    @Override
    public boolean issueTo(Member member) {
        System.out.println("Reference books cannot leave the library.");
        return false;
    }
    @Override
    public String describe() { return super.describe() + " | Reference section: " + section; }
}

class LibraryService {
    private final List<Book> books = new ArrayList<>();
    private final List<Member> members = new ArrayList<>();

    public void addBook(Book book) { if (book != null) books.add(book); }
    public void addMember(Member member) { if (member != null) members.add(member); }
    public Member findMember(int id) {
        for (Member member : members) if (member.getId() == id) return member;
        return null;
    }
    public Book findBook(int id) {
        for (Book book : books) if (book.getId() == id) return book;
        return null;
    }
    public void displayBooks() {
        if (books.isEmpty()) { System.out.println("No books."); return; }
        for (Book book : books) System.out.println(book.describe());
    }
    public void search(String title) {
        boolean found = false;
        for (Book book : books) {
            if (book.getTitle().toLowerCase().contains(title.toLowerCase())) {
                System.out.println(book.describe());
                found = true;
            }
        }
        if (!found) System.out.println("No matching books.");
    }
}

public class LibraryManagementSystem {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        LibraryService library = new LibraryService();
        library.addMember(new Member(101, "Aparna"));
        library.addMember(new Member(102, "Teja"));
        library.addBook(new Book(1, "Clean Code", "Robert C. Martin"));
        library.addBook(new ReferenceBook(2, "Java Language Specification", "Oracle", "CS-Reference"));

        while (true) {
            System.out.println("\n1. Add member");
            System.out.println("2. Add book");
            System.out.println("3. Display books");
            System.out.println("4. Search books");
            System.out.println("5. Issue book");
            System.out.println("6. Return book");
            System.out.println("0. Exit");
            System.out.print("Choose: ");
            String choice = input.nextLine().trim();
            try {
                if (choice.equals("0")) break;
                if (choice.equals("1")) {
                    System.out.print("Member ID: "); int id = Integer.parseInt(input.nextLine());
                    System.out.print("Name: "); String name = input.nextLine();
                    library.addMember(new Member(id, name));
                    System.out.println("Member added.");
                } else if (choice.equals("2")) {
                    System.out.print("Book ID: "); int id = Integer.parseInt(input.nextLine());
                    System.out.print("Title: "); String title = input.nextLine();
                    System.out.print("Author: "); String author = input.nextLine();
                    library.addBook(new Book(id, title, author));
                    System.out.println("Book added.");
                } else if (choice.equals("3")) {
                    library.displayBooks();
                } else if (choice.equals("4")) {
                    System.out.print("Title: "); library.search(input.nextLine());
                } else if (choice.equals("5")) {
                    System.out.print("Book ID: "); Book book = library.findBook(Integer.parseInt(input.nextLine()));
                    System.out.print("Member ID: "); Member member = library.findMember(Integer.parseInt(input.nextLine()));
                    if (book == null || member == null) throw new IllegalArgumentException("Book or member not found.");
                    System.out.println(book.issueTo(member) ? "Book issued successfully." : "Book unavailable or reference-only.");
                } else if (choice.equals("6")) {
                    System.out.print("Book ID: "); Book book = library.findBook(Integer.parseInt(input.nextLine()));
                    System.out.print("Member ID: "); Member member = library.findMember(Integer.parseInt(input.nextLine()));
                    if (book == null || member == null) throw new IllegalArgumentException("Book or member not found.");
                    System.out.println(book.returnFrom(member) ? "Book returned successfully." : "Return rejected.");
                } else {
                    System.out.println("Invalid option.");
                }
            } catch (NumberFormatException error) {
                System.out.println("Error: enter a valid integer.");
            } catch (IllegalArgumentException error) {
                System.out.println("Error: " + error.getMessage());
            }
        }
        input.close();
    }
}
