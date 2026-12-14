### DISCORSO AIOTI

3. In this clip we want to show how dynamic the IDE and the filesystem management is, everything can be changed at any moment. Once the application is saved it is available from the Apps tab, it is ready to be activated, edited or deleted. Editing the application from the IDE, like changing a value in a block, or adding new ones brings immediate changes to the App.
After the changes it will be enough to save and go back to the Apps tab and activate it. In the clip it is clear that the threshold actually changed from 10 to 5 cm.
From the Apps tab it is also possible to Stop the running App and see in which state every App is.

4. Now we will show how an App can be deleted and the complete life-cycle of a running App.
Once the App gets deleted it will be removed from the edge filesystem.
We created a demo App which emulates a distance sensor linked to a traffic semaphore. The app was built using Sensor, Actuator, Logic and Loop blocks. Based on the distance sensed by the sensor the semaphore changes color. We used if and else-if blocks to build the App, inside a while loop.
In the dashboard it is also possible to see the sensed distance and the real-time color of the semaphore from the badges at the bottom of the tab.

5. In the end we will show what happens to discovered services when the device disappears, or in our case when Atlas is stopped on the Raspberry.
The edge no longer receives tweets and at first the device is shown as offline, when for a complete cycle the edge didn't receive any tweet from the device, and then all services and relatioships linked to that device disappear from the dashboard, meaning the device is not part of the Smart Space anymore and its services are not avaliable anymore. 

We also created a mock DDL to show how our dashboard reacts to new devices, showing again the ability to adapt to new device always in the same way.