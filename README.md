The idea for my project is going be an app where writers can post any writing they are working on and will receive edits and feedback by fellow users. A problem this app solves is being too nervous to ask for help when writing since the users won't know anything about each other, other than their user name. The intended users are college students writing essays or doing creative writing assignments. Actions users will be able to do are sign up, login, post, comment, and like posts.  

Entities:
    User
    Post
    Comment
    Edit

Business Rules:
    A user can make any number of posts, but each post is made by one user
    A post can have have up to 50 comments, but each comment must be connected to one post
     Each post can have up to 20 edits, each edit must be linked to one post
    User can add up to 10 edit to a post, each edit is made by one user

ERD:
![ERD](images/writing_website_erd.png)

Relations
![Relations](images/writing_website_relations.png)


Database Implementation:

Used MySQL
Added "users" and "comments" tables
Comments are made by one user each and contains a user foreign key, users can create comments on any post

schema.sql file
![schema.sql_file](schema.sql)

Users Table Creation:
![users_table_create](database/assignment5_users_table_create.png)

Comments Table Creation:
![comments_table_create](database/assignment5_comments_table_create.png)

Resulting Tables:
![show_tables](database/assignment5_show_tables.png)


Setup and Execution Intructions:
    On your IDE, clone the project using the following link: https://github.com/descurra/wdbp_writing_website.git

    Once you have done that, run the project on your server and go to the rgister page. 

    Enter your registration details. Once you have done that, go to the post page. 

    You should be able to make add your content and what type of writing you are doing. 


Further Work and Enhancements:
    My app could be improved by adding the ability to comment on posts and add edits to them. Users should be able to friend each other and directly chat with each other without the conversation becoming public. I would also want to add a opage where users can write and save drafts of their writing wihtout having to post about it. 